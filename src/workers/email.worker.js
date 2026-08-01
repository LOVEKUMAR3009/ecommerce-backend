const { Worker } = require("bullmq");
const connection = require("../config/bullmq");
const mailService = require("../mail/mail.service");
function startEmailWorker() {
  const worker = new Worker(
    "email",
    async (job) => {
      switch (job.name) {
        case "send-otp":
          await mailService.sendOtp(job.data.email, job.data.otp);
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
    console.log(`Job ${job.id} completed`);
  });

  worker.on("failed", (job, err) => {
    console.error(`Job ${job?.id} failed:`, err.message);
  });

  worker.on("error", (err) => {
    console.error("Worker error:", err);
  });

  return worker
}


module.exports = startEmailWorker;