const Project = require("../models/projectModel");

exports.createProject = async (data) => {
  return await Project.create(data);
};

exports.getProject = async (id) => {
  return await Project.findByPk(id);
};

exports.updateProject = async (id, data) => {
  const project = await Project.findByPk(id);
  if (!project) throw new Error("Project not found");

  await project.update(data);
  return project;
};

exports.deleteProject = async (id) => {
  const project = await Project.findByPk(id);
  if (!project) throw new Error("Project not found");

  await project.destroy();
  return { message: "Project deleted" };
};

exports.getProjectsByUser = async (userId) => {
  return await Project.findAll({
    where: { owner_id: userId },
  });
};
