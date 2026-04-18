const express = require('express');
const turnoRouter = require('./turno.router')
const router = express.Router();

router.use('/turnos', turnoRouter);

module.exports = router;