const IORedis = require("ioredis");
const config = require("./config");

const connection = new IORedis({
  host: config.redis.host,
  port: config.redis.port,
  maxRetriesPerRequest: null,
});

connection.on("connect", () => {
  console.log("BullMQ Redis connected");
});

connection.on("error", (err) => {
  console.error(err);
});

module.exports = connection;
