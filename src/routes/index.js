import express from "express";
import medicoRouter from "./medico.router.js";
import sedeRouter from "./sede.router.js";
//import turnoRouter from "./turno.router.js";

const router = express.Router();

router.use("/medicos", medicoRouter);
router.use("/sedes", sedeRouter);
//router.use("/turnos", turnoRouter);

export default router;