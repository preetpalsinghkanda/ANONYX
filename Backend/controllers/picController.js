const User = require("../models/User")
const cloudinary = require("../config/cloudinary")


const profilePic = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(401).json({
                msg: "select an img"
            })
        }

        const pic = await cloudinary.uploader.upload(
            `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`,
            {
                folder: "ANONYX/profilePic"
            }
        )

        const user = await User.findByIdAndUpdate(
            req.user._id,
            {
                pic: pic.secure_url
            }, {
            new: true
        }
        )

        if(!user){
            return res.status(404).json({
                msg: "user not found"
            })
        }

        res.status(200).json({
            msg:"profile picture updated!",user
        })



    } catch (err) {
        res.status(500).json({
            msg: "img upload fail"
        })
    }
}

module.exports =  profilePic 