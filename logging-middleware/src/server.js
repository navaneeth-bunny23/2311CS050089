require("dotenv").config();

const app = require("./app");
const log = require("./utils/logger");

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {

    console.log(`🚀 Server running on port ${PORT}`);

    await log(
        "backend",
        "info",
        "middleware",
        "Logging middleware initialized successfully"
    );

});