const IORedis = require("ioredis");
const config = require("./config");
const logger = require("../logger/logger")
const connection = new IORedis({
  host: config.redis.host,
  port: config.redis.port,
  maxRetriesPerRequest: null,
});

connection.on("connect", () => {
  logger.info("BullMQ Redis connected");
});

connection.on("error", (err) => {
  logger.error(err,"error while connecting reddis");
});

module.exports = connection;
