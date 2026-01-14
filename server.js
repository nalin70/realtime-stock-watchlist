const http = require("http");
const app = require("./src/app");
const socketIO = require("socket.io");
const redis = require("./src/config/redis");
const initSocket = require("./src/socket");
const { schedulePriceFetch } = require("./src/jobs/priceFetcher.job");

const server = http.createServer(app);
const io = socketIO(server, {
    cors: { origin: "*" }
});

initSocket(io);

// Emit prices every 3 seconds
setInterval(async () => {
    const prices = await redis.get("LATEST_PRICES");
    if (prices) {
        io.emit("price-update", JSON.parse(prices));
    }
}, 3000);

schedulePriceFetch();

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
