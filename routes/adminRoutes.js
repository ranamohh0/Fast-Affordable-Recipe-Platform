const express = require("express");

const router = express.Router();

const adminController = require("../controllers/adminController");
const requireAdmin = require("../middleware/adminMiddleware");

router.get(
    "/dashboard",
    requireAdmin,
    adminController.showAdminDashboard
);

module.exports = router;