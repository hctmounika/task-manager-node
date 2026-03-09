const redis = require("redis");
require("dotenv").config();

const publisher = redis.createClient({
  socket: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
  },
});

const subscriber = publisher.duplicate();

(async () => {
  await publisher.connect();
  await subscriber.connect();
})();

module.exports = { publisher, subscriber };
