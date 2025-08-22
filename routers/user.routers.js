const { User } = require("../models");
const express = require("express");

const {
    register,
    login,
    uploadAvatar,
    userTicketSummary,
    bookingTicket,
    deleteTicket,
} = require("../controllers/user.controllers");
const { uploadImage } = require("../middlewares/upload/upload-image");
const { authenticate } = require("../middlewares/auth/authenticate");
const user = require("../models/user");
//const { checkExist } = require("../middlewares/validation/checkExist");

const userRouter = express.Router();

userRouter.post("/register", register);
userRouter.post("/login", login);
userRouter.post(
    "/upload-avatar",
    authenticate,
    uploadImage("user"),
    uploadAvatar
);
userRouter.post("/:id/booking", bookingTicket);
userRouter.delete("/:id/delete", deleteTicket);
userRouter.get("/:id", userTicketSummary);

module.exports = {
    userRouter,
};
