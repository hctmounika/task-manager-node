const WebSocket = require("ws");
const { subscriber } = require("../config/redis");

const startSocketServer = (server) => {
  const wss = new WebSocket.Server({ server });

  wss.on("connection", (ws) => {
    console.log("User connected to WebSocket");
  });

  subscriber.subscribe("notifications", (message) => {
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  });
};

module.exports = startSocketServer;
