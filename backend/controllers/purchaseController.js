const db = require("../config/db");

const createPurchase = async (req, res) => {
    try {
        const { baseId, equipmentTypeId, quantity } = req.body;

        if (!baseId || !equipmentTypeId || !quantity) {
            return res.status(400).json({
                message: "baseId, equipmentTypeId and quantity are required"
            });
        }

        if (quantity <= 0) {
            return res.status(400).json({
                message: "Quantity must be greater than 0"
            });
        }

        const result = await db.query(
            `INSERT INTO purchases
             (base_id, equipment_type_id, quantity)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [baseId, equipmentTypeId, quantity]
        );

        res.status(201).json({
            message: "Purchase created successfully",
            purchase: result.rows[0]
        });

    } catch (error) {
        console.error("Create purchase error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


const getPurchases = async (req, res) => {
    try {
        let query = `
            SELECT
                p.id,
                p.base_id,
                b.name AS base_name,
                p.equipment_type_id,
                e.name AS equipment_name,
                e.category,
                p.quantity,
                p.created_at
            FROM purchases p
            JOIN bases b
                ON p.base_id = b.id
            JOIN equipment_types e
                ON p.equipment_type_id = e.id
        `;

        const values = [];

        if (req.query.baseId) {
            values.push(req.query.baseId);
            query += ` WHERE p.base_id = $1`;
        }

        query += ` ORDER BY p.created_at DESC`;

        const result = await db.query(query, values);

        res.json({
            purchases: result.rows
        });

    } catch (error) {
        console.error("Get purchases error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


module.exports = {
    createPurchase,
    getPurchases
};