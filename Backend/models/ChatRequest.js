const mongoose = require("mongoose")

const chatRequestSchema = new mongoose.Schema(
    {
        from: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "User"

        }, to: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "User"
        },
        note: {
            type: String,
            trim: true,
            default: "hey accept my request!",

            status: {
                type: String,
                enum: ["pending", "accepted", "rejected"],
                default: "pending"
            }
        }
    },
    { timestamps: true },
)

module.exports = mongoose.model(chatRequestSchema)