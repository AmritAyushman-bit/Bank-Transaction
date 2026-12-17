
import ApiError from "../Middleware/Error.middleware.js";
import HigherFunc from "../Middleware/HigherFunction.middleware.js";
import jwt from "jsonwebtoken";
import UserModel from "../Model/User.model.js";
import AccessAndRefreshToken from "../Middleware/AcsessAndRefresh.middleware.js";

const RefreshToken = HigherFunc(async (req, res) => {

    const Refeshtoken = req.cookies?.Refresh;

    if (!Refeshtoken) {
        throw new ApiError(400, "Refresh Token Not Found");
    }

    const RefreshDecoded = jwt.verify(
        Refeshtoken,
        process.env.REFRESH
    );

    const user = await UserModel.findById(RefreshDecoded?._id);

    if (!user) {
        throw new ApiError(404, "User Not Found");
    }

    // Check stored refresh token
    if (Refeshtoken !== user.Refresh) {
        throw new ApiError(401, "Invalid Refresh Token");
    }

    const option = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production"
    };

    const {
        AccessToken,
        RefreshToken
    } = await AccessAndRefreshToken(user._id);

    return res.status(200)
        .cookie("Access", AccessToken, option)
        .cookie("Refresh", RefreshToken, option)
        .json({
            success: true,
            message: "Access Token Refreshed Successfully"
        });
});

export default RefreshToken;
