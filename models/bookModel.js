import { Sequelize } from "sequelize";
import db from '../config/database.js';
import Author from "./authorModel.js";

const { DataTypes } = Sequelize;

const Book = db.define('books', {
    bookId: {
        type: DataTypes.STRING(36),
        defaultValue: DataTypes.UUIDV4
    },
    title: DataTypes.STRING,
    authorId: {
        type: DataTypes.STRING(36),
        references: {
            model: Author,
            key: 'authorId'
        },
        allowNull: false
    },
    publisher_year: DataTypes.INTEGER,
    category: DataTypes.STRING
}, {
    freezeTableName: true
})

export default Book;

