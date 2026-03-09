const Task = require("../models/taskModel");
const axios = require("axios");
const publisher = require("../config/redis");

exports.createTask = async (data, token) => {
  console.log(token, "tokenn");
  const user = await axios.get(
    `${process.env.USER_SERVICE_URL}/api/users/${data.assigned_user_id}`,
    {
      headers: {
        Authorization: token,
      },
    },
  );

  if (!user.data) {
    throw new Error("User not found");
  }

  const project = await axios.get(
    `${process.env.PROJECT_SERVICE_URL}/api/projects/${data.project_id}`,
    {
      headers: {
        Authorization: token,
      },
    },
  );

  if (!project.data) {
    throw new Error("Project not found");
  }
  const task = await Task.create(data);
  const event = {
    user_id: data.assigned_user_id,
    message: `Task assigned: ${data.title}`,
    type: "TASK_ASSIGNED",
  };
  await publisher.publish("notifications", JSON.stringify(event));
  return task;
};

exports.getTask = async (id) => {
  return await Task.findByPk(id);
};

exports.updateTask = async (id, data) => {
  const task = await Task.findByPk(id);

  if (!task) throw new Error("Task not found");

  await task.update(data);

  return task;
};

exports.deleteTask = async (id) => {
  const task = await Task.findByPk(id);

  if (!task) throw new Error("Task not found");

  await task.destroy();

  return { message: "Task deleted successfully" };
};

exports.getTasksByUser = async (userId) => {
  return await Task.findAll({
    where: { assigned_user_id: userId },
  });
};
