import express from "express";
import cors from "cors";
import router from "./routes/index.js";
import dotenv from "dotenv";
import errorHandler from "./middleware/error.handler.middleware.js";

dotenv.config();

const app = express();

app.get("/healthcheck", (req,res) => {
    res.status(200);
    res.json({
        status: "ok"
    });
});


app.use(express.json());
app.use(cors());
app.use(router);
app.use(errorHandler);

export default app;
