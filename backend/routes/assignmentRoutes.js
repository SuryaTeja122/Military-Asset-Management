const express = require("express");

const {
    createAssignment,
    getAssignments
} = require("../controllers/assignmentController");

const authenticateToken = require("../middlewares/authMiddleware");

const {
    authorizeRoles,
    enforceBaseScope
} = require("../middlewares/rbacMiddleware");

const router = express.Router();

router.post(
    "/",
    authenticateToken,
    authorizeRoles("ADMIN", "BASE_COMMANDER"),
    createAssignment
);

router.get(
    "/",
    authenticateToken,
    enforceBaseScope,
    getAssignments
);

module.exports = router;