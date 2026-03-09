const taskService = require("../services/taskService");

exports.createTask = async (req, res) => {
  try {
    const task = await taskService.createTask(
      req.body,
      req.headers["authorization"]?.split(" ")[1],
    );

    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTask = async (req, res) => {
  const task = await taskService.getTask(req.params.id);

  res.json(task);
};

exports.updateTask = async (req, res) => {
  const task = await taskService.updateTask(req.params.id, req.body);

  res.json(task);
};

exports.deleteTask = async (req, res) => {
  const result = await taskService.deleteTask(req.params.id);

  res.json(result);
};

exports.getTasksByUser = async (req, res) => {
  const tasks = await taskService.getTasksByUser(req.params.userId);

  res.json(tasks);
};
