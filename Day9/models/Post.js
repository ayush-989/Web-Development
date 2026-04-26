const mongosose = require("mongoose");

const postSchema = new mongosose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        content: {
            type: String,
            required: true,
            trim:true
        },
        user: {
            type: mongosose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Post = mongosose.model("Post", postSchema);

module.exports = Post;
