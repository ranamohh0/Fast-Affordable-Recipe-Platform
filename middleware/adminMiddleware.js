const requireAdmin = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect("/login");
    }

    if (req.session.user.role !== "admin") {
        return res.redirect("/dashboard");
    }

    next();
};

module.exports = requireAdmin;