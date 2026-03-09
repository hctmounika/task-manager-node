const redis = require("redis");

const publisher = redis.createClient({
  socket: {
    host: "127.0.0.1",
    port: 6379,
  },
});

(async () => {
  await publisher.connect();
  console.log("Task Service connected to Redis");
})();

module.exports = publisher;
