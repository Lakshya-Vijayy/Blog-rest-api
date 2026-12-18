
const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
            minlength: [3, "Title must be at least 3 characters"],
            maxlength: [150, "Title cannot exceed 150 characters"]
        },

        content: {
            type: String,
            required: [true, "Content is required"],
            minlength: [10, "Content must be at least 10 characters"]
        },

        author: {
            type: String,
            required: [true, "Author name is required"],
            trim: true
        },

        category: {
            type: String,
            required: [true, "Category is required"],
            trim: true,
            lowercase: true
        }
    },
    {
        timestamps: true
    }
);

const Post = mongoose.model("Post", postSchema);

module.exports = Post;
