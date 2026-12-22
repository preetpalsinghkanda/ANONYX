const express = require("express")
const router = express.Router()
const jwt = require("jsonwebtoken")
const { myChats , myInfo ,deleteChat, favToggle} = require("../controllers/chatController")
const { searchCode, sendRequest, receiveRequest, handleRequest } = require("../controllers/requestController")

const protect = (req, res, next) => {
    try {
        const header = req.headers.authorization || ""
        const token = header.startsWith("Bearer ") ? header.split(" ")[1] : null


        if (!token) return res.status(400).json({
            msg: "Login please"
        })

        req.userId = jwt.verify(token, process.env.JWT_KEY).id

        next()

    } catch (err) {
        return res.status(401).json({
            msg: "Invalid token or Missing"
        })
    }

}

router.use(protect)

router.get("/search/:code", searchCode)
router.get("/incoming", receiveRequest)
router.get("/chats", myChats)
router.put("/:id", handleRequest)
router.post("/send", sendRequest)
router.get("/me", myInfo)
router.put("/fav/:chatId",favToggle)
router.delete("/chat/:chatId" ,deleteChat)

module.exports = router