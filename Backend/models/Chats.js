const mongoose = require("mongoose");
const chatSchema = new mongoose.Schema({
  members: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],
  chatKey: {
    type: String,
    required: true,
    unique: true,
  },

},
  { timestamps: true },);

module.exports = mongoose.model("Chats", chatSchema);
