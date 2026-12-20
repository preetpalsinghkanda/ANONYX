// import React from 'react'
const multer = require("multer")
const storage = multer.memoryStorage()

const upload = multer({
    storage,
    fileFilter: (req, img, x) => {
        if (img.mimetype.startsWith("image/")) {
            x(null, true)
        } else {
            x(new Error("img allowed only"))
        }
    }
})

module.exports = upload