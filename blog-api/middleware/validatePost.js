
const { body, validationResult } = require("express-validator");

const validatePost = [
    body("title")
        .trim()
        .notEmpty().withMessage("Title is required")
        .isLength({ min: 3, max: 150 })
        .withMessage("Title must be between 3 and 150 characters"),

    body("content")
        .trim()
        .notEmpty().withMessage("Content is required")
        .isLength({ min: 10 })
        .withMessage("Content must be at least 10 characters"),

    body("author")
        .trim()
        .notEmpty().withMessage("Author name is required"),

    body("category")
        .trim()
        .notEmpty().withMessage("Category is required"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array().map(error => ({
                    field: error.path,
                    message: error.msg
                }))
            });
        }

        next();
    }
];

module.exports = validatePost;
