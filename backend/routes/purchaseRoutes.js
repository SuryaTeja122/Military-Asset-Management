const express = require("express");

const {
    createPurchase,
    getPurchases
} = require("../controllers/purchaseController");

const authenticateToken = require("../middlewares/authMiddleware");

const {
    authorizeRoles,
    enforceBaseScope
} = require("../middlewares/rbacMiddleware");

const router = express.Router();


// Create a purchase
router.post(
    "/",
    authenticateToken,
    authorizeRoles("ADMIN", "LOGISTICS_OFFICER"),
    createPurchase
);


// Get purchases
router.get(
    "/",
    authenticateToken,
    enforceBaseScope,
    getPurchases
);


module.exports = router;