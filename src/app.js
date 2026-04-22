import express from 'express';
import errorHandler from './middleware/error.handler.middleware.js';
import router from './routes/index.js';

const app = express();

app.use(express.json());

app.use('/turno', router);

app.use(errorHandler);

export default app;