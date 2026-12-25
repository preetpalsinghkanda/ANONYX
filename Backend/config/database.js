const mongoose = require("mongoose");

const connect = async () => {
  try {
    console.log("mongo url", Boolean(process.env.MONGO_URL))
    await mongoose.connect(process.env.MONGO_URL);
    console.log("connected!");
  } catch (err) {
    console.log("connection failed", err.message);
  }
};

module.exports = connect;
