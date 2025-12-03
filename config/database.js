import { Sequelize } from "sequelize";

const db = new Sequelize('crud_books', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
})

export default db;