const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    realName: {
      required: true,
      type: String,
      trim: true,
    },
    anonyxName: {
      type: String,
      // required :  true ,
      trim: true,
      default: "user",
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      lowercase: true,
    },

    secretPin: {
      type: Number,
      // unique : true ,
      required: true,
    },

    secretCode: {
      type: String,
      unique: true,
      required: true,
      uppercase: true,

    },

    isActiveUser: {
      type: Boolean,
    },

    isBanned: {
      type: Boolean,
      default: false,
    },
    isVIP: {
      type: Boolean,
      required: true,
      default: false,
    },
    pic: {
      type: String,
      default: "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png",
    },
    description: {
      type: String,
      required: true,
    },
    fav: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Chats"
      }
    ]
  },

  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

module.exports = User;
