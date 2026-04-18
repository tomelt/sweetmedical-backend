import express from 'express'
import errorHandler from './middleware/error.handler.middleware.js'

const app = express();

app.use(express.json());
app.use(errorHandler);

export default app;