const express = require("express")
const router = express.Router();
const {registerUser, loginUser, getusers} = require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware");
router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/getusers", getusers);
router.get("/getUsers", authmiddleware,(req, res)=>{
    res.status(200).json({
        success: true,
        message: "Profile accessed successfully",
        user: req.user
    })
})
module.exports = router;  