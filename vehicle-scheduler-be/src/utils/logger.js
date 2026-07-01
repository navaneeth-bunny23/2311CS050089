const axios = require("axios");
require("dotenv").config();

const { BASE_URL } = require("../config/constants");

async function log(stack, level, packageName, message) {
    try {
        const response = await axios.post(
            `${BASE_URL}/logs`,
            {
                stack,
                level,
                package: packageName,
                message
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.TOKEN}`,
                    "Content-Type": "application/json"
                }
            }
        );

        console.log("✅ Log Created");
        console.log(response.data);

    } catch (error) {
        console.error("❌ Logging Error");

        if (error.response) {
            console.error(error.response.data);
        } else {
            console.error(error.message);
        }
    }
}

module.exports = log;