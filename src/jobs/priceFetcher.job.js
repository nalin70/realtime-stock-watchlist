const priceQueue = require("../queues/price.queue");

async function schedulePriceFetch() {
    await priceQueue.add(
        "fetch-prices",
        {
            assets: ["bitcoin", "ethereum", "solana"]
        },
        {
            repeat: { every: 10000 }, // every 10 sec
            removeOnComplete: true
        }
    );

    console.log("Price fetch job scheduled");
}

module.exports = { schedulePriceFetch };
