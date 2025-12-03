// express validator
import { body, validationResult } from 'express-validator';

export const validateAuthor = [
    body('authorName')
        .isString()
        .notEmpty().withMessage('author name is required'),
    body('gender')
        .isString()
        .notEmpty().withMessage('gender is required'),
    body('age')
        .isInt()
        .notEmpty().withMessage('age is required')
]

export const validateBook = [
    body('title')
        .isString()
        .notEmpty().withMessage('Title is required'),
    body('authorId')
        .notEmpty().withMessage('Author ID is required'),
    body('publisher_year')
        .isInt()
        .notEmpty().withMessage('Publisher year is required'),
    body('category')
        .isString()
        .notEmpty().withMessage('Category is required'),

]

export const checkValidator = (req, res, next) => {
    const errors = validationResult(req)

    if (!errors.isEmpty()) {
        // Jika ada error, kirim status 400 Bad Request
        return res.status(400).json({
            success: false,
            message: 'Validasi data gagal',
            errors: errors.array()
        });
    }

    next();
}