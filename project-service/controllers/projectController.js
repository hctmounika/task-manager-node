const projectService = require("../services/projectService");

exports.createProject = async (req, res) => {
  try {
    const project = await projectService.createProject(req.body);
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getProject = async (req, res) => {
  const project = await projectService.getProject(req.params.id);
  res.json(project);
};

exports.updateProject = async (req, res) => {
  const project = await projectService.updateProject(req.params.id, req.body);
  res.json(project);
};

exports.deleteProject = async (req, res) => {
  const result = await projectService.deleteProject(req.params.id);
  res.json(result);
};

exports.getProjectsByUser = async (req, res) => {
  const projects = await projectService.getProjectsByUser(req.params.userId);
  res.json(projects);
};
