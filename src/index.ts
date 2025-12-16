import express from 'express';
const app: express.Application = express();
import { resolve } from "path"
import { config } from "dotenv"
import connectDB from './database/DBC';
config({ path: resolve("./config/.env") })
const port = process.env.PORT;


connectDB()

app.listen(port, () => {
    return console.log(`server is listening on ${port}`);
});