import express from 'express';
import TurnoController from '../controllers/turno.controller.js';

const turnoController = TurnoController.instance();
const router = express.Router();

router.route('/')
    .get((req, res) => turnoController.getTurnosDisponibles(req, res))
    .post((req, res) => turnoController.reservarTurno(req, res));

router.route('/:id')
    .get((req, res) => turnoController.getTurnoById(req, res))
    .patch((req, res) => turnoController.updateTurno(req, res));

export default router;