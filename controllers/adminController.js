const User = require("../models/User");
const Recipe = require("../models/Recipe");

const showAdminDashboard = async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });

        const recipes = await Recipe.find()
            .populate("createdBy")
            .sort({ createdAt: -1 });

        res.render("adminDashboard", {
            users,
            recipes
        });

    } catch (error) {
        console.error("Admin dashboard error:", error);

        res.status(500).send(
            "Something went wrong while loading the admin dashboard."
        );
    }
};

module.exports = {
    showAdminDashboard
};