
const bcrypt = require("bcrypt");
const AdminUser = require("./models/AdminUser");

const createAdmin = async () => {
    try {
        const email = "admin@gmail.com";
        const password = "Admin123456";

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = await AdminUser.findOneAndUpdate(
            { email },
            {
                name: "Admin",
                email,
                password: hashedPassword,
                role: "admin"
            },
            {
                new: true,
                upsert: true
            }
        );

        console.log("Admin account ready.");
        console.log("Email:", admin.email);
        console.log("Password:", password);

        process.exit(0);
    } catch (error) {
        console.error("Error creating/updating admin:", error);
        process.exit(1);
    }
};

createAdmin();