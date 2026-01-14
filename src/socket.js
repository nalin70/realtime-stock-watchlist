module.exports = io => {
    io.on("connection", socket => {
        console.log("Client connected:", socket.id);

        socket.on("subscribe", assets => {
            console.log("Subscribed to:", assets);
            socket.join("prices");
        });

        socket.on("disconnect", () => {
            console.log("Client disconnected:", socket.id);
        });
    });
};
