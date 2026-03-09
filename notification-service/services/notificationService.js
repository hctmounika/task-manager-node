const Notification = require("../models/notificationModel");
const { publisher } = require("../config/redis");

exports.sendNotification = async (data) => {
  const notification = await Notification.create(data);

  await publisher.publish("notifications", JSON.stringify(notification));

  return notification;
};

exports.getNotificationsByUser = async (userId) => {
  return await Notification.findAll({
    where: { user_id: userId },
  });
};
