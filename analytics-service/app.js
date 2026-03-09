const express = require("express");
const sequelize = require("./config/db");
const analyticsRoutes = require("./routes/analyticsRoutes");
const runConsumer = require("./consumers/taskConsumer");
require("dotenv").config();

const app = express();

app.use(express.json());

app.use("/api/analytics", analyticsRoutes);

/* -------- DB CONNECTION WITH RETRY -------- */

const connectDB = async () => {
  let retries = 10;

  while (retries) {
    try {
      await sequelize.sync();
      await sequelize.authenticate();
      console.log("Analytics DB connected");
      break;
    } catch (err) {
      console.log("Database not ready, retrying in 5 seconds...");
      retries--;
      await new Promise((res) => setTimeout(res, 5000));
    }
  }
};

/* -------- START SERVER -------- */

const startServer = async () => {
  await connectDB();

  runConsumer(); // start kafka consumer

  app.listen(process.env.PORT || 5004, () => {
    console.log("Analytics Service running on port 5004");
  });
};

startServer();
