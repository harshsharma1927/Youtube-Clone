import { Router } from "express";
import { registerUser } from "../controllers/user.controller.js";
import { uploads } from "../middlewares/multer.js";

const router=Router();

router.route("/register").post(
    uploads.fields([
        { 
            name: "avatar", 
            maxCount: 1 

        },
        { 
            name: "coverimage",
             maxCount: 1 
            }
    ]),
    registerUser
)


export default router