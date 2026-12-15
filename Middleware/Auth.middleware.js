
import UserModel from "../Model/User.model.js";
import ApiError from "./Error.middleware.js";
import jwt from "jsonwebtoken";

const IsLogedIn = async (req, res, next) => {
    try {
        const authorization = req.get("authorization");
        const headerToken = authorization?.match(/^Bearer\s+(.+)$/i)?.[1];
        const AccessTokenRef = req.cookies?.Access || headerToken;

        if (!AccessTokenRef) {
            throw new ApiError(401, "Access Token Not Found");
        }

        const bearerToken = jwt.verify(
            AccessTokenRef,
            process.env.ACESSTOKEN
        );

        const user = await UserModel.findById(bearerToken?._id);

        if (!user) {
            throw new ApiError(404, "User Not Found");
        }

        req.user = user;

        next();

    } catch (error) {
        return res.status(error.statusCode || 401).json({
            success: false,
            message: error.message || "Authentication Failed"
        });
    }
};

export default IsLogedIn;
