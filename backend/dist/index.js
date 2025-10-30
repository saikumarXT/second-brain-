import express from "express";
const app = express();
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import cors from "cors";
import { linksModel, userModel } from "./db.js";
import { contentModel } from "./db.js";
import { jwt_secretKey } from "./config.js";
import { userMiddleware } from "./auth.js";
import { random } from "./utils.js";
await mongoose.connect("mongodb+srv://sss:HCFQZ3ciMniZrcKi@cluster0.3vp3tpw.mongodb.net/newbrain");
app.use(cors());
app.use(express.json());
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
        console.log(error);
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
console.log("Registering /api/v1/content route...");
console.log("userMiddleware:", userMiddleware);
app.post("/api/v1/content", userMiddleware, async (req, res) => {
    const link = req.body.link;
    const type = req.body.type;
    const postContent = await contentModel.create({
        link,
        type,
        title: req.body.title,
        userId: req.userId,
        tags: [],
    });
    if (postContent) {
        res.json({
            message: "Content added",
        });
    }
    else {
        res.json({
            message: "Content adding failed",
        });
    }
});
app.get("/api/v1/content", userMiddleware, async (req, res) => {
    const userId = req.userId;
    try {
        const content = await contentModel
            .find({
            userId: userId,
        })
            .populate("userId", "userName");
        if (content) {
            res.status(200).json({
                content,
            });
        }
    }
    catch (err) {
        res.status(400).json({
            message: "you are not logged in",
        });
    }
});
app.delete("/api/v1/content", userMiddleware, async (req, res) => {
    const userId = req.userId;
    const { contentId } = req.body;
    try {
        await contentModel.deleteMany({
            contentId: contentId,
            userId: userId,
        });
    }
    catch (err) {
        res.status(400).json({
            message: "content not deleted",
        });
    }
});
app.post("/api/v1/brain/share", userMiddleware, async (req, res) => {
    const share = req.body.share;
    const userId = req.userId;
    if (share) {
        const existingLink = await linksModel.findOne({
            userId: userId,
        });
        if (existingLink) {
            res.json({
                hash: existingLink.hash,
            });
            return;
        }
        const hash = random(10);
        await linksModel.create({
            userId: userId,
            hash: hash
        });
        res.json({
            hash
        });
    }
    else {
        await linksModel.deleteOne({
            userId: req.userId
        });
        res.json({
            message: "Removed link"
        });
    }
});
app.get("/api/v1/brain/:shareLink", userMiddleware, async (req, res) => {
    const hash = req.params.shareLink;
    const link = await linksModel.findOne({
        hash,
    });
    if (!link) {
        res.status(411).json({
            message: "Sorry incorrect input",
        });
        return;
    }
    // userId
    const content = await contentModel.find({
        userId: link.userId,
    });
    console.log(link);
    const user = await userModel.findOne({
        _id: link.userId,
    });
    if (!user) {
        res.status(411).json({
            message: "user not found, error should ideally not happen",
        });
        return;
    }
    res.json({
        username: user.userName,
        content: content,
    });
});
app.listen(3002, () => console.log("http://localhost:3002"));
//# sourceMappingURL=index.js.map