const express = require("express");
const router = express.Router();

const recipeMongoController = require("../controllers/recipeMongoController");

router.get("/create-recipe", recipeMongoController.showCreateForm);
router.post("/create-recipe", recipeMongoController.createRecipe);

router.get("/edit-recipe/:id", recipeMongoController.showEditForm);
router.post("/edit-recipe/:id", recipeMongoController.updateRecipe);

router.get("/recipes-list", recipeMongoController.listRecipes);

// Delete Record (Task 19)
router.get("/delete-recipe/:id", recipeMongoController.showDeleteConfirm);
router.post("/delete-recipe/:id", recipeMongoController.deleteRecipe);
module.exports = router;
