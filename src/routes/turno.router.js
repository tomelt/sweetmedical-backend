const express = require('express');
const TurnoController = require('../controllers/turnoController');

const turnoController = TurnoController.instance();

const router = express.Router();

router.route('/')
    .get((req, res) => turnoController.getTurnos(req, res))
    .post((req, res) => turnoController.createTurno(req, res));

router.route('/:id')
    .get((req, res) => turnoController.getTurnoPorId(req, res))
    .put((req, res) => turnoController.updateTurno(req, res))
    .delete((req, res) => turnoController.deleteTurno(req, res));

    
module.exports = router;