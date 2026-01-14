const { Worker } = require("bullmq");
const redis = require("./src/config/redis");
const { getPrices } = require("./src/services/coingecko.service");

new Worker(
    "price-queue",
    async job => {
        const { assets } = job.data;

        const prices = await getPrices(assets);
        await redis.set("LATEST_PRICES", JSON.stringify(prices));

        console.log("Prices updated:", prices);
        return prices;
    },
    {
        connection: redis
    }
);
