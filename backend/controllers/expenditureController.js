const db = require("../config/db");

const createExpenditure = async (req, res) => {
    try {
        const { baseId, equipmentTypeId, quantity, reason } = req.body;

        if (!baseId || !equipmentTypeId || !quantity || !reason) {
            return res.status(400).json({
                message: "baseId, equipmentTypeId, quantity and reason are required"
            });
        }

        if (quantity <= 0) {
            return res.status(400).json({
                message: "Quantity must be greater than 0"
            });
        }

        const result = await db.query(
            `INSERT INTO expenditures
            (base_id, equipment_type_id, quantity, reason)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [baseId, equipmentTypeId, quantity, reason]
        );

        res.status(201).json({
            message: "Expenditure created successfully",
            expenditure: result.rows[0]
        });

    } catch (error) {
        console.error("Create expenditure error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

const getExpenditures = async (req, res) => {
    try {
        let query = `
            SELECT
                x.*,
                b.name AS base_name,
                e.name AS equipment_name,
                e.category
            FROM expenditures x
            JOIN bases b ON x.base_id = b.id
            JOIN equipment_types e
                ON x.equipment_type_id = e.id
        `;

        const values = [];

        if (req.query.baseId) {
            values.push(req.query.baseId);
            query += ` WHERE x.base_id = $1`;
        }

        query += ` ORDER BY x.id DESC`;

        const result = await db.query(query, values);

        res.json({
            expenditures: result.rows
        });

    } catch (error) {
        console.error("Get expenditures error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

module.exports = {
    createExpenditure,
    getExpenditures
};