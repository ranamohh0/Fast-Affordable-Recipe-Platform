const mongoose = require("mongoose");
const adminDB = require("../config/adminDB");

const adminUserSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true
        },

        role: {
            type: String,
            default: "admin"
        }
    },
    {
        timestamps: true
    }
);

module.exports = adminDB.model("AdminUser", adminUserSchema);