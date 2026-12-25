const express = require("express");
require("dotenv").config();

const { Server } = require("socket.io");
const http = require("http");
const cors = require("cors");
const jwt = require("jsonwebtoken")
const User = require("./models/User.js")

const Message = require("./models/Message.js")

const adminRoutes = require("./routes/admin.js");
const authRoutes = require('./routes/auth.js')
const Chats = require("./models/Chats.js")
const ChatRequest = require("./routes/request.js")
const profileRoute = require("./routes/profilePic.js")

// const code = require("./utils/secretPin");


const origins = [
  "http://localhost:5173", "https://anonyx-wheat.vercel.app", "https://anonyx-kj7t-alpha.vercel.app",
]

//database
const connectDataBase = require("./config/database");
// const { default: socket } = require("../Frontend/src/lib/socket.js");

const app = express();
const server = http.createServer(app);

const SI = new Server(server, {
  cors: {
    origin: origins,
    methods: ["GET", "POST"],
    credentials: true,
  },
});


SI.use(async (socket, next) => {

  try {

    const token = socket.handshake.auth.token

    if (!token) {
      return next(new Error("Auth Needed"))

    }

    const decoded = jwt.verify(token, process.env.JWT_KEY)
    const user = await User.findById(decoded.id)


    if (!user) {
      return next(new Error("User not Found!"))
    }

    socket.user = user
    next()

  } catch (err) {

    // console.log(err.message)
    next(new Error("Expired Token or Invalid Token"))
  }

})



//handle middleware
app.use(cors(

  {
    origin: origins,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,

  }
));

app.use(express.json());

//mongo connect
// connectDataBase();

app.use(async (req, res, next) => {

  try {
    await connectDataBase()

    next()

  } catch (err) {
    return res.status(500).json({
      msg: "connection failed"
    })
  }
})

app.set("io", SI)


//test route !
app.get("/", (req, res) => {
  res.status(200).json({
    message: "server on",
    // secretCode: code(),
  });
});

//admin routes
app.use("/api/admin", adminRoutes);



//auth route
app.use('/auth', authRoutes)

app.use("/request", ChatRequest)

app.use("/api", profileRoute)


SI.on("connection", (socket) => {
  // console.log(socket.user.anonyxName, "connected");

  socket.join(`user:${socket.user._id}`)

  socket.on("join_public", async () => {


    try {
      await socket.join("public")
      // console.log(socket.user.anonyxName, "Just Joined public chat", socket.rooms.has("public"))

      const msg = await Message.find({
        chatType: "public",
      }).sort({
        createdAt: -1
      }).limit(100).populate("sender", "anonyxName pic")

      msg.reverse()

      socket.emit("public_messages", msg)


    } catch (err) {
      console.log(err.message)
    }

  })


  socket.on("send_message", async (data) => {
    try {

      const msgText = data.message?.trim()

      if (!msgText || msgText.length > 998) {
        return
      }


      const newMsg = await Message.create({
        sender: socket.user._id,
        message: msgText,
        chatType: "public"
      })

      // console.log("mst saved", newMsg._id)
      const savedMessage = await Message.findById(newMsg._id).populate("sender", "anonyxName pic")




      SI.to("public").emit("receive_message", savedMessage)


    } catch (err) {
      console.log(err.message)
    }
  })

  socket.on("load_chat", async (chatId) => {
    try {
      const chat = await Chats.findOne({

        _id: chatId,
        members: socket.user._id,
      })

      if (!chat) return

      const msgs = await Message.find({ chat: chatId, chatType: "private" }).sort({ createdAt: -1 }).limit(100).populate("sender", "anonyxName pic")

      socket.emit("chat_messages", { chatId, messages: msgs.reverse() })

    } catch (err) {
      console.log(err.message)
    }
  })

  socket.on("send_chat_message", async ({ chatId, message }) => {
    try {
      const text = message?.trim()

      if (!text || text.length > 990) return

      const chat = await Chats.findOne({
        _id: chatId,
        members: socket.user._id,
      })

      if (!chat) return

      const newMsg = await Message.create({
        message: text,
        chatType: "private",
        chat: chatId,
        sender: socket.user._id

      })

      await Chats.updateOne({ _id: chatId }, { $set: { updatedAt: new Date() } })

      const savedMsg = await Message.findById(newMsg.id).populate("sender", "anonyxName pic")

      chat.members.forEach((x) => {
        SI.to(`user:${x}`).emit("receive_chat_message", { chatId, message: savedMsg })
      })

    } catch (err) {
      console.log(err.message)
    }
  })

  socket.on("disconnect", () => {
    console.log(socket.user.anonyxName, "disconnect");
  });
});

//server running on this
server.listen(process.env.PORT, () => {
  console.log("working properly");
});
