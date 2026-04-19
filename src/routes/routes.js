import express from "express";
import disponibilidadesRoutes from "./disponibilidadesRoutes.js";

const router = express.Router();

router.use("/medicos/:id/disponibilidades", disponibilidadesRoutes);

export default router;
