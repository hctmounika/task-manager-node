const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Task = sequelize.define(
  "Task",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
    },
    description: {
      type: DataTypes.TEXT,
    },
    project_id: {
      type: DataTypes.INTEGER,
    },
    assigned_user_id: {
      type: DataTypes.INTEGER,
    },
    status: {
      type: DataTypes.STRING,
    },
    priority: {
      type: DataTypes.STRING,
    },
    due_date: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "tasks",
    timestamps: false,
  },
);

module.exports = Task;
