const express = require("express");

const {
    createTransfer,
    getTransfers
} = require("../controllers/transferController");

const authenticateToken = require("../middlewares/authMiddleware");

const {
    authorizeRoles,
    enforceBaseScope
} = require("../middlewares/rbacMiddleware");

const router = express.Router();

router.post(
    "/",
    authenticateToken,
    authorizeRoles("ADMIN", "LOGISTICS_OFFICER"),
    createTransfer
);

router.get(
    "/",
    authenticateToken,
    enforceBaseScope,
    getTransfers
);

module.exports = router;