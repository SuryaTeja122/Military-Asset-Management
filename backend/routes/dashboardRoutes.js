const express = require("express");

const {
    getDashboard
} = require("../controllers/dashboardController");

const authenticateToken = require("../middlewares/authMiddleware");
const { enforceBaseScope } = require("../middlewares/rbacMiddleware");

const router = express.Router();

router.get(
    "/",
    authenticateToken,
    enforceBaseScope,
    getDashboard
);

module.exports = router;