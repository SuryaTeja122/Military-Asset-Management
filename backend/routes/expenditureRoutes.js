const express = require("express");

const {
    createExpenditure,
    getExpenditures
} = require("../controllers/expenditureController");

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
    createExpenditure
);

router.get(
    "/",
    authenticateToken,
    enforceBaseScope,
    getExpenditures
);

module.exports = router;