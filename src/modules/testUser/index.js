const express = require("express");
const router = express.Router();
const controller = require("../testUser/controller")

router.post("/register", controller.registerUser);
router.post("/login", controller.loginUser);
router.get("/get-profile", controller.getProfile);

module.exports = router;
