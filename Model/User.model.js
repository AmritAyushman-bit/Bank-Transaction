
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: Number,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    dob: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true,
        enum: ["User", "Admin"]
    },
    Refresh: {
        type: String
    }
}, { timestamps: true });


// Password hashing
UserSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return;
    }

    this.password = await bcrypt.hash(this.password, 10);
});


// Password comparison
UserSchema.methods.isSame = async function (password) {
    return await bcrypt.compare(password, this.password);
};


// Access token
UserSchema.methods.AccessToken = function () {
    return jwt.sign(
        {
            _id: this._id,
            name: this.name,
            email: this.email
        },
        process.env.ACESSTOKEN,
        {
            expiresIn: process.env.ACESSTOKEN_EXPIRE
        }
    );
};


// Refresh token
UserSchema.methods.RefreshToken = function () {
    return jwt.sign(
        {
            _id: this._id
        },
        process.env.REFRESH,
        {
            expiresIn: process.env.REFRESH_EXPIRE
        }
    );
};


const UserModel = mongoose.model("user", UserSchema);

export default UserModel;
