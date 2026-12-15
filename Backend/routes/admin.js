const express = require("express");
const router = express.Router();

const { createUser, allUser, deleteUser } = require("../controllers/adminController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware")

router.post("/create", authMiddleware, adminMiddleware, createUser);
router.post("/users", authMiddleware, adminMiddleware, allUser)
router.delete("/user/:id", authMiddleware, adminMiddleware, deleteUser)

module.exports = router;
