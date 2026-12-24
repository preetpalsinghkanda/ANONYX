const Chats = require("../models/Chats")
// import
const User = require("../models/User")

const myChats = async (req, res) => {
    try {
        const chats = await Chats.find({ members: req.userId }).sort({ updatedAt: -1 }).populate("members", "anonyxName pic")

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

const myInfo = async (req, res) => {
    try {

        const user = await User.findById(req.userId).select()

        if (!user) return res.status(404).json({
            msg: "No user"
        })
        return res.status(200).json({
            user
        })

    } catch (err) {
        return res.status(400).json({
            msg: err.message
        })

    }
}

const favToggle = async (req, res) => {
    try {

        const { chatId } = req.params
        // const

        const chat = await Chats.findOne({
            _id: chatId,
            members: req.userId,

        })

        if (!chat) {
            return res.status(404).json({
                msg: "no chat found"
            })
        }
        const my = await User.findById(req.userId).select("fav")

        const myFav = (my?.fav || []).some((id) => String(id) === String(chatId))

        const updatedFav = await User.findByIdAndUpdate(
            req.userId,
            myFav ? { $pull: { fav: chatId } } : { $addToSet: { fav: chatId } },
            { new: true }
        ).select("fav")


        return res.status(200).json({
            fav: updatedFav.fav
        })

    } catch (err) {
        return res.status(500).json({
            msg: err.message
        })
    }
}

const deleteChat = async (req, res) => {
    try {

        const { chatId } = req.params

        const chat = await Chats.findOneAndDelete({
            _id: chatId,
            members: req.userId,

        })

        if (!chat) {
            return res.status(404).json({
                msg: "Chat doesn't exist"
            })
        }

        // const
        await User.updateMany(
            { _id: { $in: chat.members } },
            { $pull: { fav: chatId } }
        )

        return res.status(200).json({
            msg: "Chat Deleted :>"
        })


    } catch (err) {
        return res.status(500).json({
            msg: err.message

        })



    }
}

module.exports = { myChats, myInfo, deleteChat, favToggle }