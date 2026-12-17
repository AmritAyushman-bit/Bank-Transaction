import mongoose from "mongoose";
import ApiError from "../Middleware/Error.middleware.js";
import TransactionModel from "../Model/Transaction.model.js";
import AccountModel from "../Model/Account.model.js";
import LedgerModel from "../Model/Leager.model.js";
import HigherFunc from "../Middleware/HigherFunction.middleware.js";

const Transaction = HigherFunc(async (req, res) => {

    const { from, to, amount, idempotency } = req.body;

    const userId = req.user?._id;

    // Basic validation
    if (!userId || !from || !to || amount === undefined || amount === null || !idempotency) {
        throw new ApiError(400, "All transaction fields are required");
    }

    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
        throw new ApiError(400, "Invalid transaction amount");
    }

    // Find accounts
    const Sender = await AccountModel.findOne({
        accountNumber: from,
        holder: userId
    });

    const Receiver = await AccountModel.findOne({
        accountNumber: to
    });

    if (!Sender || !Receiver) {
        throw new ApiError(404, "Account Not Found");
    }

    if (Sender.accountNumber === Receiver.accountNumber) {
        throw new ApiError(400, "Cannot transfer to the same account");
    }

    // Check idempotency
    const existingTransaction = await TransactionModel.findOne({
        idempotency
    });
    if (existingTransaction) {
        if (existingTransaction.status === "Complete") {
            return res.status(200).json({
                message: "Payment Already Completed"
            });
        }

        return res.status(409).json({
            message: "Transaction Already Exists",
            status: existingTransaction.status
        });
    }

    // Check account status
    if (
        Sender.status !== "Active" ||
        Receiver.status !== "Active"
    ) {
        throw new ApiError(403, "Account is not Active");
    }

    // Start MongoDB session
    const session = await mongoose.startSession();

    try {

        await session.withTransaction(async () => {

            // Atomic debit: balance cannot go below zero
            const debit = await AccountModel.updateOne(
                {
                    _id: Sender._id,
                    balance: { $gte: Number(amount) }
                },
                {
                    $inc: { balance: -Number(amount) }
                },
                { session }
            );

            if (debit.modifiedCount !== 1) {
                throw new ApiError(400, "Insufficient Balance");
            }

            // Credit receiver
            await AccountModel.updateOne(
                { _id: Receiver._id },
                {
                    $inc: { balance: Number(amount) }
                },
                { session }
            );

            // Create transaction record
            const [transaction] = await TransactionModel.create(
                [{
                    from: Sender._id,
                    to: Receiver._id,
                    amount: Number(amount),
                    idempotency,
                    status: "Complete"
                }],
                { session }
            );

            // Credit ledger
            await LedgerModel.create(
                [{
                    account: Receiver._id,
                    amount: Number(amount),
                    transaction: transaction._id,
                    type: "CREDIT"
                }],
                { session }
            );

            // Debit ledger
            await LedgerModel.create(
                [{
                    account: Sender._id,
                    amount: Number(amount),
                    transaction: transaction._id,
                    type: "DEBIT"
                }],
                { session }
            );

        });

        return res.status(201).json({
            message: "Transaction Completed Successfully"
        });

    } finally {
        await session.endSession();
    }

});

export default Transaction;