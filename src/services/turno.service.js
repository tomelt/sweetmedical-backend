export default class TurnoService {
    constructor(turnoRepository) {
        this.turnoRepository = turnoRepository;
    }
    //TODO necesito ayuda de rama
    
    findById(id) {
        return this.turnoRepository.findById(id).then(turno => {
            if (!turno) {
                throw new TurnoNotFound(id);
            }
            return this.toDto(turno);
        });
    }

<<<<<<< HEAD
    findAllDisponibles(filtro) {
        return this.turnoRepository.findAllDisponibles(filtro).then(turnos => {
            return turnos.map(turno => this.toDto(turno));
        });
    }

    create(data) {
        return this.turnoRepository.save(data).then(turno => {
            return this.toDto(turno);
        });
    }

    update(id, data) {
        return this.turnoRepository.update(id, data).then(turno => {
            return this.toDto(turno);
        });
    }
=======
  getTurnosDisponibles({ medicoId, practicaId, sedeId, fechaDesde, fechaHasta }) {
    let medicosYPracticas = this._resolverMedicosYPracticas(medicoId, practicaId);

    const {fechaDesde: desde, fechaHasta: hasta} = this._resolverFechas(fechaDesde, fechaHasta);

    let turnosPosibles = medicosYPracticas.flatMap(({medico, practica}) =>
        this.agenda.generarTurnos(medico, practica, desde, hasta)
    );

    if(sedeId) {
      turnosPosibles = turnosPosibles.filter(turno => turno.esEnSede(sedeId));
    }

    return turnosPosibles.filter(turno => !this._turnoYaReservado(turno));
  }

  // Si un medico viene con una practica puntual que NO tiene entonces se devuelve una lista vacia.
  _resolverMedicosYPracticas(medicoId, practicaId) {
    const medicosPromise = medicoId ? this.medicoService.getMedicoById(medicoId).then(medico => [medico]) : this.medicoService.getAll();

    return medicosPromise.then(medicos => {
      return this._combinarMedicosPracticas(medicos, practicaId);
    });
  }

  _combinarMedicosPracticas(medicos, practicaId) {
    //flatMap me permite eliminar medicos que no tengan esa practica, si es que se dá el caso en que se piden todos.
    return medicos.flatMap(medico => {
      if(practicaId) {
        const practica = medico.practicaPorId(practicaId);
        return practica ? [{medico, practica}] : [];
      }
      return medico.practicasQueOfrece().map(practica => ({medico, practica}));
    });
  }

  _resolverFechas(desde, hasta) {
    const fechaDesde = desde ?? new Date();
    const fechaHasta = hasta ?? this._sumarDias(fechaDesde, 7);
    return {fechaDesde, fechaHasta};
  }

  getById(id) {
    const idNumerico = Number(id);
    return this.turnoRepository.findById(idNumerico);
  }

  actualizarEstado(id, nuevoEstado, motivo) {
    return this.turnoRepository.findById(id).then((turno) => {
      if (!turno) throw new TurnoNotFound(id);

      // El Turno valida internamente la transición (cancelación tardía, etc.)
      turno.actualizarEstado(
        nuevoEstado,
        turno.paciente,
        motivo ?? "Actualización de estado",
      );

      return this.turnoRepository.save(turno);
    });
  }

  reservarTurno({ medicoId, pacienteId, fechaHora, sedeId, practicaId }) {
    if (fechaHora <= new Date()) throw new FechaPasadaError();

    const medico = this.medicoService.findById(medicoId);
    const paciente = this.pacienteService.findById(pacienteId);

    const practica = this.practicaService.findById(practicaId);

    const sede = medico.sedes.find((s) => s.id === sedeId);
    if (!sede) throw new SedeInvalidaError(sedeId);

    if (!medico.atiendePractica(practica)) throw new PracticaNoOfrecidaError();

    const costo = practica.getCosto(); // TODO estaria bueno que se calculase en base al plan paciente.plan.calcularCosto(practica);

    const turnoAReservar = new Turno(
      null,
      medico,
      paciente,
      fechaHora,
      sede,
      practica,
    );

    if (this._turnoYaReservado(turnoAReservar))
      throw new TurnoNoDisponibleError();

    turnoAReservar.setCosto(costo);
    turnoAReservar.actualizarEstado(
      EstadoTurno.RESERVADO,
      paciente,
      "Reserva de turno",
    ); // TODO estaria bueno recibir el motivo

    return this.turnoRepository.save(turnoAReservar);
  }

  _sumarDias(fecha, cantidadDias) {
    const nuevaFecha = new Date(fecha);
    nuevaFecha.setDate(fecha.getDate() + cantidadDias);

    return nuevaFecha;
  }

  _turnoYaReservado(turno) {
    const duracionTurnoMins = turno.getPractica().getDuracionTurnoEnMins();

    const fechaDesde = turno.getFecha();
    const fechaHasta = new Date(
      fechaDesde.getTime() + duracionTurnoMins * 60 * 1000,
    );

    const reservados = this.turnoRepository.findByMedicoAndFechaBetween(
      turno.getMedico(),
      turno.getFecha(),
      fechaHasta,
    );

    return reservados.some((turnoReservado) =>
      turnoReservado.solapadoCon(turno),
    );
  }
>>>>>>> 21-feature-busqueda-filtrada
}