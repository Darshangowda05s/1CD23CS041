import express from "express";
import { log, errlogmidware } from './logging-middleware/logger.js';
const app = express();
app.use(express.json());


app.get("/", async (req, res) => {
    await log("backend", "info", "route", "Root endpoint was accessed");
    res.json({ message: "Server is running" });
});

app.get("/error", (req, res, next) => {
    next(new Error("This is a test error"));
});



app.use(errlogmidware);

app.listen(3000);