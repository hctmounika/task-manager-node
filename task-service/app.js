const express = require("express");
const sequelize = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
require("dotenv").config();

const app = express();

app.use(express.json());

app.use("/api/tasks", taskRoutes);

sequelize.sync().then(() => {
  console.log("Task DB connected");

  app.listen(process.env.PORT, () => {
    console.log("Task Service running on port " + process.env.PORT);
  });
});
