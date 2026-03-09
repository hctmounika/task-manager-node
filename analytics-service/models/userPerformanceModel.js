const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const UserPerformance = sequelize.define(
  "UserPerformance",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: DataTypes.INTEGER,
    tasks_completed: DataTypes.INTEGER,
    tasks_pending: DataTypes.INTEGER,
    avg_completion_time: DataTypes.INTEGER,
  },
  { tableName: "user_performance", timestamps: false },
);

module.exports = UserPerformance;
