const mongoose = require("mongoose")
const User = require("../models/User")
const chatRequestSchema = require("../models/ChatRequest")
const Chats = require("../models/Chats");



const createKey = (x, y) => {
    [String(x), String(y)].sort().join("_")
}

const searchCode = async (req, res) => {
    try {

        const code = req.params.code?.trim()

        if (!code) return console.log("code not found")


        const user = await User.findOne({ secretCode: code })

        if (!user) return console.log("user not found")

        if (String(user._id) === String(req.userId)) {
            return console.log("it's your code")
        }

        return res.status(200).json({ user })



    } catch (err) {
        return console.log(err.message)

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


        const pairKey = createKey(me, toId)

        const alreadyChat = await Chats.findOne({
            pairKey
        })

        if (alreadyChat) {
            return res.status(400).json({
                msg: "Already in chats"
            })
        }



        const request = await chatRequestSchema.create({
            from: req.userId,
            to: toId,
            note: note?.trim()
        })



        return res.status(200).json({
            msg: "Request sent!"
        })


    } catch (err) {
        return console.log(err.message)
    }
}


const receiveRequest = async (req, res) => {
    try {

        const requests = await chatRequestSchema.find({
            to: req.userId,
            status: "pending",
        }).sort({
            createdAt: -1
        })


        return res.status(200).json({
            requests
        })

    } catch (err) {
        return res.status(500).json({
            msg: err.msg
        })
    }
}


const handleRequest = async (req, res) => {
    try {

    } catch (err) {
        return res.status(500).json({
            msg: err.message
        })
    }
}


module.exports = { searchCode, sendRequest, receiveRequest }
