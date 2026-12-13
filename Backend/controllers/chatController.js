const Chats = require("../models/Chats")

const myChats = async (req, res) => {
    try {
        const chats = await Chats.find({ members: req.userId }).sort({ updatedAt: -1 }).populate("members", "anonyxName")

        const list = chats.map((x) => ({
            _id: x._id,
            user: x.members.find((y) => String(y._id) !== String(req.userId))
        }))


        return res.status(200).json({
            chats: list
        })

    } catch (err) {
        return res.status(500).json({
            msg: err.message
        })
    }
}

module.exports = { myChats }