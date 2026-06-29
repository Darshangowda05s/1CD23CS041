import express from "express";
import { log, errlogmidware } from './logging-middleware/logger.js';
const app = express();
app.use(express.json());




app.use(errlogmidware);

app.listen(3000);