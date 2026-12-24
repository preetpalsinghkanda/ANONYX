const mongoose = require("mongoose")
const User = require("../models/User")
const chatRequestSchema = require("../models/ChatRequest")
const Chats = require("../models/Chats");



const createKey = (x, y) => {
    return [String(x), String(y)].sort().join("_")
}

const searchCode = async (req, res) => {
    try {

        const code = req.params.code?.trim()

        if (!code)
            return res.status(404).json({
                msg: "code not found"
            })




        const user = await User.findOne({ secretCode: code })

        if (!user)
            return res.status(404).json({

                msg: "user not found"
            })


        if (String(user._id) === String(req.userId)) {
            return res.status(400).json({
                msg: "it's your code",
            })

        }

        return res.status(200).json({ user })



    } catch (err) {
        return res.status(500).json({
            msg: err.message,
        })

    }
}

const sendRequest = async (req, res) => {
    try {

        const me = req.userId
        const { toId, note } = req.body

        const target = await User.findById(toId)

        if (!target) {
            return res.status(500).json({
                msg: "User not found"
            })
        }

        if (String(toId) === String(req.userId)) {
            return res.status(400).json({
                msg: "Can't add yourself"
            })
        }


        const chatKey = createKey(me, toId)

        const alreadyChat = await Chats.findOne({
            chatKey
        })

        if (alreadyChat) {
            return res.status(400).json({
                msg: "Already in chats"
            })
        }

        const pendingReq = await chatRequestSchema.findOne(
            {
                from : me ,
                to  : toId,
                status : "pending"
            }
        )

        if(pendingReq) {
            return res.status(404).json({
                msg : "request already sent!!"
            })
        }




        const request = await chatRequestSchema.create({
            from: req.userId,
            to: toId,
            note: note?.trim()
        })

        const populated = await request.populate("from", "anonyxName pic")
        req.app.get("io")?.to(`user:${toId}`).emit("new_request", populated)



        return res.status(200).json({
            msg: "Request sent!"
        })


    } catch (err) {
        return res.status(500).json({
            msg: err.message,
        })
    }
}


const receiveRequest = async (req, res) => {
    try {

        const requests = await chatRequestSchema.find({
            to: req.userId,
            status: "pending",
        }).sort({
            createdAt: -1
        }).populate("from", "anonyxName pic")


        return res.status(200).json({
            requests
        })

    } catch (err) {
        return res.status(500).json({
            msg: err.message
        })
    }
}


const handleRequest = async (req, res) => {
    try {
        const { action } = req.body

        if (!["accept", "reject"].includes(action)) {
            return res.status(400).json({
                msg: "Invalid"
            })
        }


        // request
        const request = await chatRequestSchema.findOne({
            _id: req.params.id,
            to: req.userId,
            status: "pending"
        })

        if (!request) {
            return res.status(404).json({
                msg: "Request not found"
            })
        }

        if (action == "reject") {
            request.status = "rejected"
            await request.save()

            return res.status(200).json({
                msg: "Request rejected "
            })
        }

        request.status = "accepted"
        await request.save()


        const chatKey = createKey(request.from, request.to)


        const chat = await Chats.findOneAndUpdate(
            { chatKey }, {
            $setOnInsert: {
                members: [request.from, request.to],
                chatKey
            }
        }, {
            upsert: true,
            new: true
        }
        )



        return res.status(200).json({
            msg: "Request accepted",
            chatId: chat._id
        })

    } catch (err) {
        return res.status(500).json({
            msg: err.message
        })
    }
}


module.exports = { searchCode, sendRequest, receiveRequest, handleRequest }
