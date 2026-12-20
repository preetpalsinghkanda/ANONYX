const express = require("express")
const router = express.Router()
const authMiddleware = require("../middleware/authMiddleware")
const upload = require("../config/multer")
const profilePic = require("../controllers/picController")


router.put("/profilePic", authMiddleware, upload.single("pic"), profilePic)

module.exports = router

