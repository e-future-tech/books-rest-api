import express from 'express';
import { createBook, deleteBook, getBooksByAuthor, getBookByAuthor, getBooks, updateBook } from '../controllers/bookController.js';

import { validateBook, checkValidator } from '../validators/Validator.js';

const router = express.Router();

router.get('/books', getBooks);
router.get('/books/:authorId', getBooksByAuthor);
router.get('/book/:bookId', getBookByAuthor);
router.post('/books', validateBook, checkValidator, createBook);
router.patch('/books', validateBook, checkValidator, updateBook);
router.delete('/books/:bookId', deleteBook);


export default router;