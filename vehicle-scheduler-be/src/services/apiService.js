const axios = require("axios");
require("dotenv").config();

const BASE_URL = process.env.BASE_URL;

const headers = {
    Authorization: `Bearer ${process.env.TOKEN}`,
    "Content-Type": "application/json"
};

async function getDepots() {
    try {
        const response = await axios.get(`${BASE_URL}/depots`, { headers });
        return response.data.depots;
    } catch (error) {
        console.log("Status:", error.response?.status);
        console.log("Data:", error.response?.data);
        throw error;
    }
}

async function getVehicles() {
    const response = await axios.get(`${BASE_URL}/vehicles`, { headers });
    return response.data.vehicles;
}

module.exports = {
    getDepots,
    getVehicles
};