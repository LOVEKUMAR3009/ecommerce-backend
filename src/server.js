const app = require("./app");
const database = require("./config/db");
const config = require("./config/config");
const startEmailWorker = require("./workers/email.worker");
const logger = require("./logger/logger");

const PORT = config.port;

async function startServer() {
  try {
    await database.connect();
    logger.info("Database connected");

    startEmailWorker();
    logger.info("Email worker started");

    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
    });
  } catch (err) {
    logger.fatal(err,"error while starting the server ");
    process.exit(1);
  }
}

startServer();
