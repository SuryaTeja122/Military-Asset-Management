const db = require("../config/db");

const getDashboard = async (req, res) => {
    try {
        const { baseId, equipmentTypeId } = req.query;

        const values = [];
        let baseCondition = "";
        let equipmentCondition = "";

        if (baseId) {
            values.push(baseId);
            baseCondition = ` AND base_id = $${values.length}`;
        }

        if (equipmentTypeId) {
            values.push(equipmentTypeId);
            equipmentCondition = ` AND equipment_type_id = $${values.length}`;
        }

        const query = `
            WITH purchase_data AS (
                SELECT COALESCE(SUM(quantity), 0) AS total
                FROM purchases
                WHERE 1=1
                ${baseCondition}
                ${equipmentCondition}
            ),

            transfer_in_data AS (
                SELECT COALESCE(SUM(quantity), 0) AS total
                FROM transfers
                WHERE destination_base_id = $1
                ${equipmentCondition.replace("equipment_type_id", "equipment_type_id")}
            ),

            transfer_out_data AS (
                SELECT COALESCE(SUM(quantity), 0) AS total
                FROM transfers
                WHERE source_base_id = $1
                ${equipmentCondition.replace("equipment_type_id", "equipment_type_id")}
            ),

            assignment_data AS (
                SELECT COALESCE(SUM(quantity), 0) AS total
                FROM assignments
                WHERE 1=1
                ${baseCondition}
                ${equipmentCondition}
            ),

            expenditure_data AS (
                SELECT COALESCE(SUM(quantity), 0) AS total
                FROM expenditures
                WHERE 1=1
                ${baseCondition}
                ${equipmentCondition}
            )

            SELECT
                (SELECT total FROM purchase_data) AS purchases,
                (SELECT total FROM transfer_in_data) AS transfers_in,
                (SELECT total FROM transfer_out_data) AS transfers_out,
                (SELECT total FROM assignment_data) AS assigned,
                (SELECT total FROM expenditure_data) AS expended
        `;

        // Dashboard calculation
        let result;

        if (baseId) {
            result = await db.query(query, values);
        } else {
            // Global dashboard without base filter
            const globalQuery = `
                SELECT
                    (SELECT COALESCE(SUM(quantity), 0) FROM purchases
                     ${equipmentTypeId ? "WHERE equipment_type_id = $1" : ""}) AS purchases,

                    (SELECT COALESCE(SUM(quantity), 0) FROM transfers
                     ${equipmentTypeId ? "WHERE equipment_type_id = $1" : ""}) AS transfers_total,

                    (SELECT COALESCE(SUM(quantity), 0) FROM assignments
                     ${equipmentTypeId ? "WHERE equipment_type_id = $1" : ""}) AS assigned,

                    (SELECT COALESCE(SUM(quantity), 0) FROM expenditures
                     ${equipmentTypeId ? "WHERE equipment_type_id = $1" : ""}) AS expended
            `;

            const globalValues = equipmentTypeId ? [equipmentTypeId] : [];
            result = await db.query(globalQuery, globalValues);

            const row = result.rows[0];

            const purchases = Number(row.purchases);
            const transfers = Number(row.transfers_total);
            const assigned = Number(row.assigned);
            const expended = Number(row.expended);

            const netMovement = purchases + transfers;
            const openingBalance = 0;
            const closingBalance =
                openingBalance + netMovement - assigned - expended;

            return res.json({
                openingBalance,
                purchases,
                transfersIn: transfers,
                transfersOut: 0,
                netMovement,
                assigned,
                expended,
                closingBalance
            });
        }

        const row = result.rows[0];

        const purchases = Number(row.purchases);
        const transfersIn = Number(row.transfers_in);
        const transfersOut = Number(row.transfers_out);
        const assigned = Number(row.assigned);
        const expended = Number(row.expended);

        const openingBalance = 0;

        const netMovement =
            purchases + transfersIn - transfersOut;

        const closingBalance =
            openingBalance +
            netMovement -
            assigned -
            expended;

        res.json({
            openingBalance,
            purchases,
            transfersIn,
            transfersOut,
            netMovement,
            assigned,
            expended,
            closingBalance
        });

    } catch (error) {
        console.error("Dashboard error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

module.exports = {
    getDashboard
};