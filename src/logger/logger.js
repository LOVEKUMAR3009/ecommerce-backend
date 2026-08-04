const pino = require("pino");
const path = require("path");
const config = require("../config/config");

const transport = config.logger.isProduction
  ? {
      target: "pino-pretty",
      options: {
        colorize: true,
        translateTime: "SYS:standard",
      },
    }
  : {
      target: "pino/file",
      options: {
        destination: path.join(
          __dirname,
          "../../",
          config.logger.directory,
          config.logger.filename,
        ),
      },
    };

const logger = pino({
  level: config.logger.level,
  timestamp: pino.stdTimeFunctions.isoTime,
  transport,
});

module.exports = logger;
