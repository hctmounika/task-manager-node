const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ProjectProgress = sequelize.define(
  "ProjectProgress",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    project_id: DataTypes.INTEGER,
    total_tasks: DataTypes.INTEGER,
    completed_tasks: DataTypes.INTEGER,
    progress_percentage: DataTypes.INTEGER,
  },
  { tableName: "project_progress", timestamps: false },
);

module.exports = ProjectProgress;
