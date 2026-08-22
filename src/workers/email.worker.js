const { Worker } = require("bullmq");
const connection = require("../config/bullmq");
const mailService = require("../mail/mail.service");
const logger = require("../logger/logger");

function startEmailWorker() {
  const worker = new Worker(
    "email",
    async (job) => {
      switch (job.name) {
        case "send-otp":
          await mailService.sendOtp(job.data.email, job.data.otp);
          break;

        case "send-password-reset":
          await mailService.sendPasswordReset(job.data.email, job.data.token);
          break;

        default:
          throw new Error(`Unknown job: ${job.name}`);
      }
    },
    {
      connection,
    },
  );

  worker.on("completed", (job) => {
    logger.info(
      {
        jobId: job.id,
        jobName: job.name,
        queue: job.queueName,
      },
      "Job completed",
    );
  });

  worker.on("failed", (job, err) => {
    logger.error(
      {
        err,
        jobId: job?.id,
        jobName: job?.name,
        queue: job?.queueName,
      },
      "Job failed",
    );
  });

  worker.on("error", (err) => {
    logger.error(
      {
        err,
      },
      "Email worker error",
    );
  });

  return worker;
}

module.exports = startEmailWorker;
