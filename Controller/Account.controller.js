import AccountModel from "../Model/Account.model.js";
import ApiError from "../Middleware/Error.middleware.js";

const Account = async (req, res) => {
    try {
        const user = req.user;

        if (!user) {
            throw new ApiError(401, "User not found");
        }

        const existingAccount = await AccountModel.findOne({
            holder: user._id
        });

        if (existingAccount) {
            throw new ApiError(400, "Account already exists");
        }

        const AccountCreate = await AccountModel.create({
            holder: user._id,
            status: "Active",
            branchName: "Bhubaneswar",
            accountNumber: "ACC" + Date.now()
        });

        return res.status(201).json({
            success: true,
            message: "Account created successfully",
            data: AccountCreate
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message
        });
    }
};

export default Account;