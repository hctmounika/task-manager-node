const kafka = require("../config/kafka");
const analyticsService = require("../services/analyticsService");

const consumer = kafka.consumer({ groupId: "analytics-group" });

const runConsumer = async () => {
  await consumer.connect();

  await consumer.subscribe({
    topic: "task-events",
    fromBeginning: true,
  });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const event = JSON.parse(message.value.toString());

      await analyticsService.processTaskEvent(event);
    },
  });
};

module.exports = runConsumer;
