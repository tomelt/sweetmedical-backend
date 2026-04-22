import express from 'express'

const app = express();

app.get("/healthcheck", (req,res) => {
    res.status(200);
    res.json({
        status: "ok"
    });

app.use(express.json());

export default app;