
import UserModel from "../Model/User.model.js";

const AccessAndRefreshToken = async (userId) => {
    try {
        const user = await UserModel.findById(userId);

        if (!user) {
            throw new Error("User not found");
        }
        const AccessToken = user.AccessToken();
        const RefreshToken = user.RefreshToken();

        user.Refresh = RefreshToken;

        await user.save({ validateBeforeSave: false });

        return { AccessToken, RefreshToken };

    } catch (error) {
        console.log("Error generating access and refresh tokens:", error);
        throw error;
    }
};

export default AccessAndRefreshToken;
