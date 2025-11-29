import express from "express";
import {
  asktoAssistant,
  getCurentUser,
} from "../controllers/User.controlers.js";
import isAuth from "./../middlewares/isAuth.js";
import upload from "./../middlewares/multer.js";
import { updateAssistant } from "../controllers/User.controlers.js";

const userRouter = express.Router();

userRouter.get("/current", isAuth, getCurentUser);
userRouter.post(
  "/update",
  isAuth,
  upload.single("assistantImage"),
  updateAssistant
);
userRouter.post("/asktoassistant", isAuth, asktoAssistant);
export default userRouter;
