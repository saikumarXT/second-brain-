import { Schema, model } from "mongoose";
import mongoose from "mongoose";
const objectId = mongoose.Types.ObjectId;
const user = new Schema({
    userName: [{ type: String, Unique: true }],
    password: [{ type: String, Unique: true }]
});
const contentType = ['image', 'audio', 'video', 'article'];
const content = new Schema({
    title: [{ type: String, unique: true }],
    /*content:[{type:String,unique:true}],*/
    userId: objectId,
    link: [{ type: String, unique: true }],
    /* type:[{type:String,enum:contentType}],*/
    tags: [{ type: objectId, ref: 'tag' }]
});
const link = new Schema({
    userId: objectId,
    url: String
});
const tag = new Schema({
    tag: [{ type: String, unique: true }],
    creatorId: [{ type: objectId, unique: true }]
});
export const userModel = model('users', user);
export const contentModel = mongoose.model('contents', content);
export const linksModel = mongoose.model('links', link);
export const tagsModel = mongoose.model('tags', tag);
//export {userModel,contentModel,linksModel,tagsModel};
//# sourceMappingURL=db.js.map