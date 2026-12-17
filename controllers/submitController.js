/*using array to store info
const projectInfo = require("../models/recipeModel");

// =========================
// Show Submit Form
// =========================

const showSubmitForm = (req, res) => {
    res.render("submit");
};

// =========================
// Handle Submit
// =========================



const handleSubmit = (req, res) => {
    const newRecipe = projectInfo.addRecipe({
        name: req.body.name,
        description: req.body.description,
        time: req.body.time,
        ingredients: req.body.ingredients
            .split(",")
            .map((item) => item.trim()),
        submittedBy: req.session.user.email
        
    });

    res.redirect(`/recipe/${newRecipe.id}`);
};

// =========================
// My Submissions
// =========================

const showMySubmissions = (req, res) => {
     const mySubmissions = projectInfo.recipes.filter(
        (recipe) => recipe.submittedBy === req.session.user.email
    );
    res.render("mySubmissions", {
        currentUser: req.session.user,
        submissions: mySubmissions
    });
};

module.exports = {
    showSubmitForm,
    handleSubmit,
    showMySubmissions
};
*/

//using mongo to store 
const Recipe = require("../models/Recipe");
const AdminUser = require("../models/AdminUser");
const AdminRecipe = require("../models/AdminRecipe");

// =========================
// Show Submit Form
// =========================

const showSubmitForm = (req, res) => {
    res.render("submit");
};

// =========================
// Handle Submit
// =========================

const handleSubmit = async (req, res) => {
    try {

        // =========================================
        // 1. Save recipe in the OLD database
        // =========================================

        const newRecipe = new Recipe({
            name: req.body.name,
            description: req.body.description,
            time: req.body.time,
            ingredients: req.body.ingredients
                .split(",")
                .map(item => item.trim()),
            createdBy: req.session.user.id
        });

        await newRecipe.save();


        // =========================================
        // 2. Find the user in Admin database
        // =========================================

        let adminUser = await AdminUser.findOne({
            email: req.session.user.email
        });


        // =========================================
        // 3. If user does not exist in Admin DB,
        //    create a copy of the user
        // =========================================

        if (!adminUser) {

            const User = require("../models/User");

            const normalUser = await User.findById(
                req.session.user.id
            );

            if (normalUser) {

                adminUser = new AdminUser({
                    name: normalUser.name,
                    email: normalUser.email,
                    password: normalUser.password,
                    role: "user"
                });

                await adminUser.save();

                console.log(
                    "User copied to Admin database:",
                    adminUser.email
                );
            }
        }


        // =========================================
        // 4. Save recipe in Admin database
        // =========================================

        if (adminUser) {

            const adminRecipe = new AdminRecipe({
                name: req.body.name,
                description: req.body.description,
                time: req.body.time,
                ingredients: req.body.ingredients
                    .split(",")
                    .map(item => item.trim()),
                createdBy: adminUser._id
            });

            await adminRecipe.save();

            console.log(
                "Recipe copied to Admin database:",
                adminRecipe.name
            );
        }


        // =========================================
        // 5. Keep the old behavior
        // =========================================

        res.redirect("/my-submissions");

    } catch (error) {

        console.error("Submit error:", error);

        res.status(500).send(
            "Something went wrong while saving."
        );
    }
};

// =========================
// My Submissions
// =========================

const showMySubmissions = async (req, res) => {
    try {

        const mySubmissions = await Recipe.find({
            createdBy: req.session.user.id
        });

        res.render("mySubmissions", {
            currentUser: req.session.user,
            submissions: mySubmissions
        });

    } catch (error) {

        console.error("My submissions error:", error);

        res.status(500).send(
            "Something went wrong."
        );
    }
};

module.exports = {
    showSubmitForm,
    handleSubmit,
    showMySubmissions
};