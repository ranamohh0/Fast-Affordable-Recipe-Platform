const mongoose = require("mongoose");

const adminDB = mongoose.createConnection(
    "mongodb://localhost:27017/admin"
);

adminDB.on("connected", () => {
    console.log("Admin MongoDB connected");
});

adminDB.on("error", (err) => {
    console.error("Admin MongoDB connection error:", err);
});

module.exports = adminDB;