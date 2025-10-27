import express from "express";
const app = express();
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import cors from "cors";
import { userModel } from "./db.js";
import { contentModel } from "./db.js";
import { jwt_secretKey } from "./config.js";
import { userMiddleware } from "./auth.js";
await mongoose.connect("mongodb+srv://sss:tRtKMXx3YTLdaTbJ@cluster0.3vp3tpw.mongodb.net/brain");
app.use(express.json());
app.use(cors());
app.post("/api/v1/signup", async (req, res) => {
    //zod , password-Hashing ,same username
    const { userName, password } = req.body;
    try {
        await userModel.create({
            userName: userName,
            password: password,
        });
        res.json({
            message: "user have created ",
        });
    }
    catch (error) {
        res.json({
            message: "entered data is invalid or repeated",
        });
    }
});
app.post("/api/v1/signin", async (req, res) => {
    const { userName, password } = req.body;
    try {
        const existingUser = await userModel.findOne({
            userName: userName,
            password: password,
        });
        if (existingUser) {
            const token = jwt.sign({ id: existingUser._id }, jwt_secretKey);
            res.status(200).json({
                token: token,
            });
        }
    }
    catch (error) {
        res.status(400).json({
            message: "message-incorrect credentials",
        });
    }
});
app.post("/api/v1/Content", userMiddleware, async (req, res) => {
    const { link, type } = req.body;
    try {
        await contentModel.create({
            link,
            type,
            //@ts-ignore
            userId: req.id,
            tag: [],
        });
        res.status(200).json({
            message: "content posted successfully",
        });
    }
    catch (err) {
        res.status(400).json({
            message: "error while adding the content",
        });
    }
});
app.get("/api/v1/Content", userMiddleware, async (req, res) => {
    const { userId } = req.body;
    try {
        const content = await contentModel.find({
            userId: userId
        }).populate("userId", "username");
        if (content) {
            res.status(200).json({
                content
            });
        }
    }
    catch (err) {
        res.status(400).json({
            message: "you are not logged in"
        });
    }
});
app.delete("/api/v1/content", userMiddleware, async (req, res) => {
    const { userId } = req.body;
    const { contentId } = req.body;
    try {
        await contentModel.deleteMany({
            contentId: contentId,
            userId: userId
        });
    }
    catch (err) {
        res.status(400).json({
            message: "content not deleted"
        });
    }
});
app.post("/api/v1/brain/share", (req, res) => { });
app.get("/api/v2/brain/:shareLink", (req, res) => { });
app.listen(3001, () => console.log("http://localhost:3001"));
//# sourceMappingURL=index.js.map