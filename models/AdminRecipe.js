const mongoose = require("mongoose");
const adminDB = require("../config/adminDB");

const adminRecipeSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true
        },

        time: {
            type: String
        },

        ingredients: [
            {
                type: String
            }
        ],

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "AdminUser",
             required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = adminDB.model("AdminRecipe", adminRecipeSchema);