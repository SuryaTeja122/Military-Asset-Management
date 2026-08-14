const db = require("../config/db");

const createAssignment = async (req, res) => {
    try {
        const {
            baseId,
            equipmentTypeId,
            quantity,
            personnelName
        } = req.body;

        if (!baseId || !equipmentTypeId || !quantity || !personnelName) {
            return res.status(400).json({
                message: "baseId, equipmentTypeId, quantity and personnelName are required"
            });
        }

        if (quantity <= 0) {
            return res.status(400).json({
                message: "Quantity must be greater than 0"
            });
        }

        const result = await db.query(
            `INSERT INTO assignments
            (base_id, equipment_type_id, quantity, personnel_name)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [baseId, equipmentTypeId, quantity, personnelName]
        );

        res.status(201).json({
            message: "Assignment created successfully",
            assignment: result.rows[0]
        });

    } catch (error) {
        console.error("Create assignment error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


const getAssignments = async (req, res) => {
    try {
        let query = `
            SELECT
                a.*,
                b.name AS base_name,
                e.name AS equipment_name,
                e.category
            FROM assignments a
            JOIN bases b ON a.base_id = b.id
            JOIN equipment_types e
                ON a.equipment_type_id = e.id
        `;

        const values = [];

        if (req.query.baseId) {
            values.push(req.query.baseId);
            query += ` WHERE a.base_id = $1`;
        }

        query += ` ORDER BY a.id DESC`;

        const result = await db.query(query, values);

        res.json({
            assignments: result.rows
        });

    } catch (error) {
        console.error("Get assignments error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


module.exports = {
    createAssignment,
    getAssignments
};