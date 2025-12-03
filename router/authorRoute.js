import express from 'express'
import {
    createAuthor,
    deleteAuthor,
    getAuthorById,
    getAuthors,
    updateAuthor
} from '../controllers/authorController.js'

import { validateAuthor, checkValidator } from '../validators/Validator.js';

// route
const router = express.Router();

router.get('/authors', getAuthors);
router.get('/authors/:authorId', getAuthorById);
router.post('/authors', validateAuthor, checkValidator, createAuthor);
router.patch('/authors', validateAuthor, checkValidator, updateAuthor);
router.delete('/authors/:authorId', deleteAuthor);

export default router