import express from 'express';
import cors from 'cors';
import bookRoute from './router/bookRoute.js';
import authorRoute from './router/authorRoute.js';
import relations from './models/index.js'

const app = express();
const port = 8000;

// middleware
app.use(cors());
app.use(express.json());

app.use(bookRoute);
app.use(authorRoute);
relations.db.sync();

app.listen(port, () => {
    console.log(`http://localhost:${port}`)
})

