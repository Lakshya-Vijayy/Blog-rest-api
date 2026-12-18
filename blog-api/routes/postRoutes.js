const validateUpdatePost = require("../middleware/validateUpdatePost");
const express = require("express");

const {
    createPost,
    getPosts,
    getPostById,
    updatePost,
    deletePost
} = require("../controllers/postController");

const validatePost = require("../middleware/validatePost");
const validateObjectId = require("../middleware/validateObjectId");

const router = express.Router();

// Create a post
router.post("/", validatePost, createPost);

// Get all posts
router.get("/", getPosts);

// Get a single post
router.get("/:id", validateObjectId, getPostById);

// Update a post
router.put("/:id", validateObjectId, validateUpdatePost, updatePost);

// Delete a post
router.delete("/:id", validateObjectId, deletePost);

module.exports = router;
