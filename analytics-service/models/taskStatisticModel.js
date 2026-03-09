const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const TaskStatistic = sequelize.define(
  "TaskStatistic",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    task_id: DataTypes.INTEGER,
    completion_time: DataTypes.INTEGER,
    completed_by: DataTypes.INTEGER,
  },
  { tableName: "task_statistics", timestamps: false },
);

module.exports = TaskStatistic;
