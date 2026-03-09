const express = require("express");
const router = express.Router();
const analyticsController = require("../controllers/analyticsController");

router.get("/tasks", analyticsController.getTaskStats);

router.get("/users", analyticsController.getUserPerformance);

router.get("/projects", analyticsController.getProjectProgress);

module.exports = router;
 