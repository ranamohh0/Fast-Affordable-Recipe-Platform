const Recipe = require("../models/Recipe");

// Show the "add recipe" form
const showCreateForm = (req, res) => {
    res.render("createRecipe");
};

// Handle form submission (Task 17)
const createRecipe = async (req, res) => {
    try {
        const newRecipe = new Recipe({
            name: req.body.name,
            description: req.body.description,
            time: req.body.time,
            ingredients: req.body.ingredients.split(",").map(item => item.trim()),
            createdBy: req.session.user.id
        });

        await newRecipe.save();

        res.redirect("/recipes-list");

    } catch (error) {
        console.error("Create recipe error:", error);
        res.status(500).send("Something went wrong while saving the recipe.");
    }
};
// Show edit form with existing data pre-filled (Task 18)
const showEditForm = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        res.render("editRecipe", { recipe: recipe });
    } catch (error) {
        console.error("Show edit form error:", error);
        res.status(500).send("Something went wrong.");
    }
};

// Handle the update (Task 18)
const updateRecipe = async (req, res) => {
    try {
        await Recipe.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            description: req.body.description,
            time: req.body.time,
            ingredients: req.body.ingredients.split(",").map(item => item.trim())
        }, { new: true });

        res.redirect("/recipes-list");

    } catch (error) {
        console.error("Update recipe error:", error);
        res.status(500).send("Something went wrong while updating the recipe.");
    }
};
// Show list of all recipes 
const listRecipes = async (req, res) => {
    try {
        const recipes = await Recipe.find();
        res.render("recipesList", { recipes: recipes });
    } catch (error) {
        console.error("List recipes error:", error);
        res.status(500).send("Something went wrong.");
    }
};
// Show delete confirmation page (Task 19)
const showDeleteConfirm = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        res.render("deleteRecipe", { recipe: recipe });
    } catch (error) {
        console.error("Show delete confirm error:", error);
        res.status(500).send("Something went wrong.");
    }
};

// Handle the delete after confirmation (Task 19)
const deleteRecipe = async (req, res) => {
    try {
        await Recipe.findByIdAndDelete(req.params.id);
        res.redirect("/recipes-list");
    } catch (error) {
        console.error("Delete recipe error:", error);
        res.status(500).send("Something went wrong while deleting the recipe.");
    }
};
module.exports = {
    showCreateForm,
    createRecipe,
    showEditForm,
    updateRecipe,
    listRecipes,
    showDeleteConfirm,
    deleteRecipe
};  
 
