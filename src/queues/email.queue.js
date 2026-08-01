// src/queues/email.queue.js

const { Queue } = require("bullmq");
const connection = require("../config/bullmq");

const emailQueue = new Queue("email", {
  connection,
});

module.exports = emailQueue;
