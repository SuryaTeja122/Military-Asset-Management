const db = require("../config/db");

const createTransfer = async (req, res) => {
    const client = await db.connect();

    try {
        const {
            sourceBaseId,
            destinationBaseId,
            equipmentTypeId,
            quantity
        } = req.body;

        if (
            !sourceBaseId ||
            !destinationBaseId ||
            !equipmentTypeId ||
            !quantity
        ) {
            return res.status(400).json({
                message: "sourceBaseId, destinationBaseId, equipmentTypeId and quantity are required"
            });
        }

        if (quantity <= 0) {
            return res.status(400).json({
                message: "Quantity must be greater than 0"
            });
        }

        if (sourceBaseId === destinationBaseId) {
            return res.status(400).json({
                message: "Source and destination bases must be different"
            });
        }

        await client.query("BEGIN");

        const transferResult = await client.query(
            `INSERT INTO transfers
            (
                source_base_id,
                destination_base_id,
                equipment_type_id,
                quantity,
                status,
                initiated_by
            )
            VALUES ($1, $2, $3, $4, 'COMPLETED', $5)
            RETURNING *`,
            [
                sourceBaseId,
                destinationBaseId,
                equipmentTypeId,
                quantity,
                req.user.userId
            ]
        );

        const transfer = transferResult.rows[0];

        await client.query(
            `INSERT INTO audit_logs
            (
                user_id,
                action,
                details
            )
            VALUES ($1, $2, $3)`,
            [
                req.user.userId,
                "CREATE_TRANSFER",
                `Transfer ${transfer.id}: ${quantity} units from base ${sourceBaseId} to base ${destinationBaseId}`
            ]
        );

        await client.query("COMMIT");

        res.status(201).json({
            message: "Transfer created successfully",
            transfer
        });

    } catch (error) {
        await client.query("ROLLBACK");

        console.error("Create transfer error:", error);

        res.status(500).json({
            message: "Transfer failed"
        });

    } finally {
        client.release();
    }
};


const getTransfers = async (req, res) => {
    try {
        let query = `
            SELECT
                t.id,
                t.source_base_id,
                sb.name AS source_base_name,
                t.destination_base_id,
                db.name AS destination_base_name,
                t.equipment_type_id,
                e.name AS equipment_name,
                e.category,
                t.quantity,
                t.status,
                t.timestamp,
                t.initiated_by
            FROM transfers t
            JOIN bases sb
                ON t.source_base_id = sb.id
            JOIN bases db
                ON t.destination_base_id = db.id
            JOIN equipment_types e
                ON t.equipment_type_id = e.id
        `;

        const values = [];

        if (req.query.baseId) {
            values.push(req.query.baseId);

            query += `
                WHERE
                    t.source_base_id = $1
                    OR t.destination_base_id = $1
            `;
        }

        query += ` ORDER BY t.timestamp DESC`;

        const result = await db.query(query, values);

        res.json({
            transfers: result.rows
        });

    } catch (error) {
        console.error("Get transfers error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


module.exports = {
    createTransfer,
    getTransfers
};