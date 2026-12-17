/*using arrays 

// =========================
// Show Dashboard
// =========================
const projectInfo = require("../models/recipeModel");
const showDashboard = (req, res) => {
    const userSubmissionsCount = projectInfo.recipes.filter(
        (recipe) => recipe.submittedBy === req.session.user.email
    ).length;

    res.render("dashboard", {
        currentUser: {
            name: req.session.user.name,
            username: req.session.user.username,
            email: req.session.user.email,
            role: req.session.user.role
        },

        submissionsCount: userSubmissionsCount
    });
};

// =========================
// Logout
// =========================

const handleLogout = (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            console.error("Logout error:", error);
            return res.status(500).send("Could not log out");
        }

        res.redirect("/login");
    });
};

module.exports = {
    showDashboard,
    handleLogout
};
*/
//using mongo 
const Recipe = require("../models/Recipe");

const showDashboard = async (req, res) => {
    try {
        const userSubmissionsCount = await Recipe.countDocuments({
            createdBy: req.session.user.id
        });

        res.render("dashboard", {
            currentUser: {
                name: req.session.user.name,
                username: req.session.user.username,
                email: req.session.user.email,
                role: req.session.user.role
            },
            submissionsCount: userSubmissionsCount
        });

    } catch (error) {
        console.error("Dashboard error:", error);
        res.status(500).send("Something went wrong.");
    }
};

// =========================
// Logout
// =========================

const handleLogout = (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            console.error("Logout error:", error);
            return res.status(500).send("Could not log out");
        }

        res.redirect("/login");
    });
};

module.exports = {
    showDashboard,
    handleLogout
};