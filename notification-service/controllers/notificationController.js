const notificationService = require("../services/notificationService");

exports.sendNotification = async (req, res) => {
  try {
    const notification = await notificationService.sendNotification(req.body);

    res.json(notification);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUserNotifications = async (req, res) => {
  const notifications = await notificationService.getNotificationsByUser(
    req.params.userId,
  );

  res.json(notifications);
};
