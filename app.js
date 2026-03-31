import express from 'express';
import { config } from 'dotenv';
import userRouter from './app/routes/user.js'
import masterRouter from './app/routes/master.js'
import publicUserRouter from './app/routes/auth.js'


config();

import cors from 'cors';


import bodyParser from 'body-parser';
import connectDB from './app/config/db.js'
const app = express();
connectDB()

app.use(cors({
    origin: ['']
}));
app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.use('/api', userRouter)
app.use('/api', masterRouter)
app.use('/api', publicUserRouter)


const PORT = process.env.PORT || 4500;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
