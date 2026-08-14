const bcrypt = require("bcryptjs");
const db = require("./config/db");

const createUsers = async () => {
    try {
        const adminPassword = await bcrypt.hash("AdminPass123!", 10);
        const commanderPassword = await bcrypt.hash("CommandPass123!", 10);
        const logisticsPassword = await bcrypt.hash("LogisticsPass123!", 10);

        // Admin
        await db.query(
            `INSERT INTO users (username, password_hash, role, base_id)
             VALUES ($1, $2, $3, $4)`,
            ["admin_user", adminPassword, "ADMIN", null]
        );

        // Base Commander - Fort Alpha (base_id = 1)
        await db.query(
            `INSERT INTO users (username, password_hash, role, base_id)
             VALUES ($1, $2, $3, $4)`,
            ["commander_alpha", commanderPassword, "BASE_COMMANDER", 1]
        );

        // Logistics Officer - Fort Alpha (base_id = 1)
        await db.query(
            `INSERT INTO users (username, password_hash, role, base_id)
             VALUES ($1, $2, $3, $4)`,
            ["logistics_officer", logisticsPassword, "LOGISTICS_OFFICER", 1]
        );

        console.log("Users created successfully");

    } catch (error) {
        console.error("Error creating users:", error);
    } finally {
        await db.end();
    }
};

createUsers();