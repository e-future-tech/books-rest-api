
Membuat REST API Books dengan Express.js

Structures
- Javascript
- Node.js
- Express.js
- Sequelize
- MySql

######################################### AUTHORS

### GET AUTHORS
GET http://localhost:8000/authors

### GET AUTHOR BY ID
GET http://localhost:8000/authors/cc370488-4940-40b4-a92f-be1cc4cfbac8

### CREATE AUTHOR
POST http://localhost:8000/authors
content-Type: application/json

{
    "authorName": "Harry",
    "gender": "Male",
    "age": "27"
}

### UPDATE AUTHOR with ID
PATCH http://localhost:8000/authors/
content-Type: application/json

{
  "authorId": "cc370488-4940-40b4-a92f-be1cc4cfbac8",
  "authorName": "Harry Potter",
  "gender": "Male",
  "age": 27
}

### GET AUTHOR BY ID
DELETE http://localhost:8000/authors/cbdc8a56-2fe1-40fe-9e6d-909ffcd810d2


######################################### BOOKS

### GET ALL BOOKS
GET http://localhost:8000/books

### GET ALL BOOKS with author id
GET http://localhost:8000/books/cbdc8a56-2fe1-40fe-9e6d-909ffcd810d2

### GET BOOK BY bookId with author relations
GET http://localhost:8000/book/cbdc8a56-2fe1-40fe-9e6d-909ffcd810d2

### CREATE BOOK with relations ("belongsTo") authorId
POST http://localhost:8000/books
Content-Type: application/json

{
    "title": "Bagaimana menjadi koki hanya dalam 2 hari",
    "authorId": "cbdc8a56-2fe1-40fe-9e6d-909ffcd810d2",
    "publisher": "Yosuko g",
    "publisher_year": "2022",
    "category": "Fiksi"
}

### UPDATE
PATCH  http://localhost:8000/books
Content-Type: application/json

{
    "bookId": "ebd5c5a1-a8ad-46b0-8ee1-3bd139313cd5",
    "title": "Lari terbirit-birit",
    "authorId": "cbdc8a56-2fe1-40fe-9e6d-909ffcd810d2",
    "publisher_year": 2029,
    "category": "Olahraga"
}

### DELETE BY BOOK ID
DELETE  http://localhost:8000/books/d5202391-b1c6-43ed-b86f-6dacfe442f07

