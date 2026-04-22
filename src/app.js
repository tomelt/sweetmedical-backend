import express from 'express'
import errorHandler from './middleware/error.handler.middleware.js'

const app = express();

app.get("/healthcheck", (req,res) => {
    res.status(200);
    res.json({
        status: "ok"
    });

app.use(express.json());
app.use(errorHandler);

export default app;