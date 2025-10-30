import { Schema, model } from "mongoose";
import mongoose from "mongoose";
const objectId = mongoose.Types.ObjectId;
const user = new Schema({
    userName: { type: String, unique: true },
    password: { type: String }
});
const content = new Schema({
    title: String,
    userId: { type: objectId, ref: "users" },
    type: String,
    link: String,
    tags: [{ type: objectId, ref: 'tags' }]
});
const link = new Schema({
    userId: { type: objectId, ref: "users", required: true, unique: true },
    hash: String,
});
const tag = new Schema({
    tag: { type: String, unique: true },
    creatorId: { type: objectId, unique: true }
});
export const userModel = model('users', user);
export const contentModel = mongoose.model('contents', content);
export const linksModel = mongoose.model('links', link);
export const tagsModel = mongoose.model('tags', tag);
//export {userModel,contentModel,linksModel,tagsModel};
//# sourceMappingURL=db.js.map