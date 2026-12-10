const express = require("express")
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const { getusers,getuserbyId,updateuserprofile, uploadProfilePhoto, getProfilePhoto } = require("../controller/usercontroller");
const upload = require("../middleware/uploadimagemiddleware");


router.get("/getusers", 
    authmiddleware,
    authorizedrole("admin"),
    getusers
);
router.get("/getuserbyId",
    authmiddleware,
    getuserbyId
)
router.post(
    "/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
);
router.patch("/updatedprofile",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
)
router.get("/get-profile-photo",
    authmiddleware,
    getProfilePhoto
)

module.exports = router;