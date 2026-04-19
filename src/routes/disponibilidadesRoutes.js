import express from "express";
import { MedicoController } from "../controllers/MedicoController.js";

const medicoController = new MedicoController();

const router = express.Router();

router
  .route("/:id/disponibilidades")
  .get((req, res) => medicoController.getHorariosDisponibles(req, res))
  .post((req, res) => medicoController.createHorarioDisponible(req, res))
  .put((req, res) => medicoController.updateDisponibilidadHoraria(req, res))
  .delete((req, res) => medicoController.deleteHorarioDisponible(req, res));

export default router;
