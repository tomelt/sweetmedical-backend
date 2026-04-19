import express from "express";
import { MedicoController } from "../controllers/MedicoController.js";
// xq importamos MedicoService y MedicoRepository???
import { MedicoService } from "../services/MedicoService.js";
import { MedicoRepository } from "../repositories/MedicoRepository.js";

const medicoController = new MedicoController();

const router = express.Router();

router
  .route("/:id/disponibilidades")
  .get((req, res) => medicoController.getHorariosDisponibles(req, res))
  .post((req, res) => medicoController.createHorarioDisponible(req, res))
  .put((req, res) => medicoController.updateHorarioDisponible(req, res))
  .delete((req, res) => medicoController.deleteHorarioDisponible(req, res));

export default router;
