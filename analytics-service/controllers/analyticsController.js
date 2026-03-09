const TaskStatistic = require("../models/taskStatisticModel");
const UserPerformance = require("../models/userPerformanceModel");
const ProjectProgress = require("../models/projectProgressModel");

exports.getTaskStats = async (req, res) => {
  const stats = await TaskStatistic.findAll();

  res.json(stats);
};

exports.getUserPerformance = async (req, res) => {
  const data = await UserPerformance.findAll();

  res.json(data);
};

exports.getProjectProgress = async (req, res) => {
  const data = await ProjectProgress.findAll();

  res.json(data);
};
