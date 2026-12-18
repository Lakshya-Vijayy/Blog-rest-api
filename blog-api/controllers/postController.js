
const Post = require("../models/Post");

// 1. Create a new blog post
const createPost = async (req, res, next) => {
    try {
        const { title, content, author, category } = req.body;

        const post = await Post.create({
            title,
            content,
            author,
            category
        });

        res.status(201).json({
            success: true,
            data: post
        });

    } catch (error) {
        next(error);
    }
};


// 2. Get all blog posts
const getPosts = async (req, res, next) => {
    try {
        const posts = await Post.find();

        res.status(200).json({
            success: true,
            count: posts.length,
            data: posts
        });

    } catch (error) {
        next(error);
    }
};


// 3. Get a single blog post
const getPostById = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Blog post not found"
            });
        }

        res.status(200).json({
            success: true,
            data: post
        });

    } catch (error) {
        next(error);
    }
};


// 4. Update a blog post
const updatePost = async (req, res, next) => {
    try {
        const allowedFields = ["title", "content", "author", "category"];

        const updates = {};

        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        const post = await Post.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Blog post not found"
            });
        }

        res.status(200).json({
            success: true,
            data: post
        });

    } catch (error) {
        next(error);
    }
};


// 5. Delete a blog post
const deletePost = async (req, res, next) => {
    try {
        const post = await Post.findByIdAndDelete(req.params.id);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Blog post not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Blog post deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createPost,
    getPosts,
    getPostById,
    updatePost,
    deletePost
};
