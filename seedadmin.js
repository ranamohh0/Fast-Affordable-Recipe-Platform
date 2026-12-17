
const bcrypt = require('bcryptjs');
const AdminUser = require('./models/AdminUser');

async function seedAdmin() {
    try {
        const existingAdmin = await AdminUser.findOne({
            email: 'admin1@gmail.com'
        });

        if (existingAdmin) {
            console.log('Admin already exists');
            return;
        }

        const hashedPassword = await bcrypt.hash('123456', 10);

        await AdminUser.create({
            name: 'Admin',
            email: 'admin1@gmail.com',
            password: hashedPassword,
            role: 'admin'
        });

        console.log('Admin created successfully');

    } catch (error) {
        console.error('Error:', error);
    } finally {
        process.exit();
    }
}

seedAdmin();