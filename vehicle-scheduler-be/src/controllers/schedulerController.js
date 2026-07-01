const { getDepots, getVehicles } = require("../services/apiService");

exports.getSchedule = async (req, res) => {

    try {

        const depots = await getDepots();

        const vehicles = await getVehicles();

        res.status(200).json({
            depots,
            vehicles
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};