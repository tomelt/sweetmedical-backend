import express from "express";
import medicoRouter from "./medico.router.js";
import sedeRouter from "./sede.router.js";

const router = express.Router();

router.use("/medicos", medicoRouter);
router.use("/sedes", sedeRouter);

export default router;