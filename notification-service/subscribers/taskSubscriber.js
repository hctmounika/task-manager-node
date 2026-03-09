const { subscriber } = require("../config/redis");
const notificationService = require("../services/notificationService");

const startSubscriber = async () => {
  await subscriber.subscribe("notifications", async (message) => {
    const data = JSON.parse(message);

    await notificationService.sendNotification(data);

    console.log("Notification received from Redis:", data);
  });
};

module.exports = startSubscriber;
