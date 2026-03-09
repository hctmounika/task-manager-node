const express = require("express");
const http = require("http");
const sequelize = require("./config/db");
const notificationRoutes = require("./routes/notificationRoutes");
const startSocketServer = require("./websocket/socketServer");
const startSubscriber = require("./subscribers/taskSubscriber");
require("dotenv").config();

const app = express();

app.use(express.json());

app.use("/api/notifications", notificationRoutes);

const server = http.createServer(app);

sequelize.sync().then(() => {
  console.log("Notification DB connected");
  startSubscriber();
  startSocketServer(server);

  server.listen(process.env.PORT, () => {
    console.log("Notification Service running on port " + process.env.PORT);
  });
});
