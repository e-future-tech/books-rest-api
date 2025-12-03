import authorModel from '../models/authorModel.js';

export const getAuthors = async (req, res) => {
    try {
        const result = await authorModel.findAll();

        res.status(200).json(result);
    } catch (error) {
        res.json(error)
    }
}

export const getAuthorById = async (req, res) => {
    try {
        const result = await authorModel.findOne({
            where: {
                authorId: req.params.authorId
            }
        });

        res.status(200).json(result);
    } catch (error) {
        res.json(error)
    }
}

export const createAuthor = async (req, res) => {
    try {
        await authorModel.create(req.body);

        res.status(201).json({ msg: "Author created" });
    } catch (error) {
        res.json({
            msg: error
        })
    }
}

export const updateAuthor = async (req, res) => {
    try {

        const checkAuthor = await authorModel.findOne({
            where: {
                authorId: req.body.authorId
            }
        })

        if (checkAuthor != null) {
            await authorModel.update(req.body, {
                where: {
                    authorId: req.body.authorId
                }
            });
        } else {
            res.json("Author is wrong")
        }

        res.status(201).json({ msg: "Author updated" });
    } catch (error) {
        res.json({
            msg: error
        })
    }
}

export const deleteAuthor = async (req, res) => {
    try {
        await authorModel.destroy({
            where: {
                authorId: req.params.authorId
            }
        });

        res.status(201).json({ msg: "Author deleted" });
    } catch (error) {
        res.json({
            msg: error
        })
    }
}