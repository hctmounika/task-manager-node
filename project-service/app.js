const express = require("express");
const sequelize = require("./config/db");
const projectRoutes = require("./routes/projectRoutes");
require("dotenv").config();

const app = express();

app.use(express.json());

app.use("/api/projects", projectRoutes);

sequelize.sync().then(() => {
  console.log("Database connected");

  app.listen(process.env.PORT, () => {
    console.log("Project Service running on port " + process.env.PORT);
  });
});
