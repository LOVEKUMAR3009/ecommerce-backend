const app = require("./app");
const database = require("./config/db");
const config = require("./config/config");
const startEmailWorker = require("./workers/email.worker");

const PORT = config.port;

async function startServer() {
  try {
    await database.connect();
    console.log("Database connected");

    startEmailWorker();
    console.log("Email worker started");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to connect to database:", err.message);
    process.exit(1);
  }
}

startServer();
