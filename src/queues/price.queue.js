const { Queue } = require("bullmq");
const redis = require("../config/redis");

const priceQueue = new Queue("price-queue", {
    connection: redis
});

module.exports = priceQueue;
