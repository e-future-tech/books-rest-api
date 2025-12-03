
import Author from './authorModel.js';
import Book from './bookModel.js';
import { Sequelize } from 'sequelize';
import db from '../config/database.js';


Author.hasMany(Book, {
    foreignKey: "authorId",
    as: "book" // setting nama property
});

Book.belongsTo(Author, {
    foreignKey: "authorId",
    as: 'author',
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE'
})

const relations = {};
relations.db = db; // <-- (1) INSTANCE/KONEKSI
relations.Sequelize = Sequelize; // <-- (2) CLASS/LIBRARY UTAMA
relations.Author = Author;
relations.Book = Book;

export default relations