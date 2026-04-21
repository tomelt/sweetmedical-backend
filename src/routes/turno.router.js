import express from 'express';
const TurnoController = require('../controllers/turno.controller.js');

const turnoController = TurnoController.instance();

const router = express.Router();

router.route('/')
    .get((req, res) => turnoController.getTurnos(req, res))
    .post((req, res) => turnoController.createTurno(req, res));

router.route('/:id')
    .get((req, res) => turnoController.getTurnoPorId(req, res))
    .put((req, res) => turnoController.updateTurno(req, res))
    .delete((req, res) => turnoController.deleteTurno(req, res));

    
export default router;