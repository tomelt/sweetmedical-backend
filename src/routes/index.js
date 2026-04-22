import express from 'express';
import turnoRouter from './turno.router.js'

const router = express.Router();
router.use(turnoRouter);

export default router;