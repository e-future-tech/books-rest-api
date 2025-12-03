import BookModel from '../models/bookModel.js'
import Author from '../models/authorModel.js';

export const getBooks = async (req, res) => {
    try {
        const result = await BookModel.findAll();

        res.status(200).json(result);
    } catch (error) {
        res.json({
            msg: error
        })
    }
}

export const getBooksByAuthor = async (req, res) => {
    try {
        const result = await BookModel.findAll({
            where: {
                authorId: req.params.authorId
            },
            include: [
                {
                    model: Author,
                    as: "author",
                    attributes: ['authorName', 'gender', 'age']
                }
            ]
        });

        res.status(200).json(result);
    } catch (error) {
        res.json({
            msg: error
        })
    }
}

export const getBookByAuthor = async (req, res) => {
    try {
        const result = await BookModel.findOne({
            where: {
                bookId: req.params.bookId
            },
            include: [
                {
                    model: Author,
                    as: "author",
                    attributes: ['authorName', 'gender', 'age']
                }
            ]
        });

        res.status(200).json(result);
    } catch (error) {
        res.json({
            msg: error
        })
    }
}

export const createBook = async (req, res) => {
    try {

        const checkAuthor = await Author.findByPk(req.body.authorId);

        if (checkAuthor != null) {

            await BookModel.create(req.body);
            res.status(201).json({ msg: "Book Created" });
        } else if (checkAuthor == null) {
            res.status(404).json({ msg: "Author Not Found" });
        }

    } catch (error) {
        res.json({
            msg: error
        })
    }
}

export const updateBook = async (req, res) => {
    try {



        const checkBookId = await BookModel.findOne({
            where: {
                bookId: req.body.bookId,
                authorId: req.body.authorId
            }
        })

        if (checkBookId != null) {

            await BookModel.update(req.body, {
                where: {
                    bookId: req.body.bookId
                }
            });

            res.status(201).json({ msg: "book updated" });

        } else {
            res.status(400).json({ msg: "book ID is Wrong" });
        }


    } catch (error) {
        res.json({
            msg: error
        })
    }
}

export const deleteBook = async (req, res) => {
    try {
        await BookModel.destroy({
            where: {
                bookId: req.params.bookId
            }
        });

        res.status(201).json({ msg: "book deleted" });
    } catch (error) {
        res.json({
            msg: error
        })
    }
}