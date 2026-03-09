const TaskStatistic = require("../models/taskStatisticModel");

exports.processTaskEvent = async (event) => {
  if (event.status === "COMPLETED") {
    await TaskStatistic.create({
      task_id: event.id,
      completion_time: event.completion_time,
      completed_by: event.assigned_user_id,
    });
  }
};
