jest.mock("../models/User", () => ({
    findOne: jest.fn()
}));

jest.mock("../models/AdminUser", () => ({
    findOne: jest.fn()
}));

jest.mock("bcrypt", () => ({
    compare: jest.fn(),
    hash: jest.fn()
}));

const User = require("../models/User");
const AdminUser = require("../models/AdminUser");
const bcrypt = require("bcrypt");

const { loginUser } = require("../controllers/authController");

describe("Login Unit Tests", () => {
    let req;
    let res;

    beforeEach(() => {
        jest.clearAllMocks();

        req = {
            body: {},
            session: {
                save: jest.fn(callback => callback(null))
            }
        };

        res = {
            status: jest.fn().mockReturnThis(),
            render: jest.fn(),
            redirect: jest.fn()
        };
    });

    test("Login with empty fields", async () => {
        req.body = { email: "", password: "" };

        await loginUser(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
    });

    test("Login with non-existing email", async () => {
        req.body = {
            email: "unknown@example.com",
            password: "password123"
        };

        AdminUser.findOne.mockResolvedValue(null);
        User.findOne.mockResolvedValue(null);

        await loginUser(req, res);

        expect(res.status).toHaveBeenCalledWith(401);
    });

    test("Login with incorrect password", async () => {
        req.body = {
            email: "user@example.com",
            password: "wrongpassword"
        };

        AdminUser.findOne.mockResolvedValue(null);
        User.findOne.mockResolvedValue({
            email: "user@example.com",
            password: "hashedpassword"
        });

        bcrypt.compare.mockResolvedValue(false);

        await loginUser(req, res);

        expect(res.status).toHaveBeenCalledWith(401);
    });

    test("Login with valid credentials", async () => {
        req.body = {
            email: "user@example.com",
            password: "password123"
        };

        AdminUser.findOne.mockResolvedValue(null);
        User.findOne.mockResolvedValue({
            _id: "123",
            name: "Test User",
            email: "user@example.com",
            password: "hashedpassword",
            role: "user"
        });

        bcrypt.compare.mockResolvedValue(true);

        await loginUser(req, res);

        expect(res.redirect).toHaveBeenCalledWith("/dashboard");
    });
});