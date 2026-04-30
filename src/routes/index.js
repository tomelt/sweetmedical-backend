import express from "express";
import turnoRouter from "./turno.router.js";
import medicoRouter from ".//medico.router.js";

const router = express.Router();
router.use("/turno", turnoRouter);
router.use("/medicos", medicoRouter);

export default router;
