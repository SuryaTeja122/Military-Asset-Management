const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: "You do not have permission to perform this action"
            });
        }

        next();
    };
};

const enforceBaseScope = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            message: "Authentication required"
        });
    }

    // Admin can access all bases
    if (req.user.role === "ADMIN") {
        return next();
    }

    // Base Commander must have a base assigned
    if (req.user.role === "BASE_COMMANDER") {
        if (!req.user.baseId) {
            return res.status(403).json({
                message: "No base assigned to this user"
            });
        }

        req.query.baseId = req.user.baseId;
    }

    next();
};

module.exports = {
    authorizeRoles,
    enforceBaseScope
};