import CambioEstadoTurno from "./cambioEstadoTurno.model.js";
import EstadoTurno from "./estadoTurno.model.js";
import { CancelacionTardiaError, TransicionEstadoInvalidaError, PracticaRequeridaError } from "../errors/turno.errors.js";

export default class Turno {
    constructor(id, medico, paciente, fecha, sede, practica, estadoTurno, historialEstados, costoSinPlan, costoConPlan) {
        this.id = id ?? null;
        this.medico = medico;
        this.paciente = paciente ?? null;
        this.fechaYHora = fecha ?? new Date();
        this.sede = sede;

        if(practica == null) throw new PracticaRequeridaError();

        this.practica = practica;
        this.estadoTurno = estadoTurno ?? EstadoTurno.DISPONIBLE;
        this.historialEstados = historialEstados ?? [];
        this.costoSinPlan = costoSinPlan ?? this.practica.getCosto();
        this.costoConPlan = costoConPlan ?? null;
    }

    toTurnoReservado() {
        return {
            id: this.id,
            medico: {
                nombre: this.medico.nombre,
                matricula: this.medico.matricula
            },
            practica: {
                nombre: this.practica.nombre,
                costo: this.practica.costo,
                duracionTurnoEnMins: this.practica.duracionTurnoEnMins
            },
            sede: {
                nombre: this.sede.nombre,
                direccion: this.sede.direccion
            },
            costoConPlan: this.costoConPlan,
            estado: this.estadoTurno,
            fechaHora: this.fechaYHora
        }
    }

    actualizarEstado(nuevoEstado, quien, motivo){
        const fechaActual = new Date();

        this._validarEstado(nuevoEstado, fechaActual);

        this.historialEstados.push(
            new CambioEstadoTurno(fechaActual, nuevoEstado, quien, motivo)
        );

        this.estadoTurno = nuevoEstado;
    }

    getInicio() {
        return this.fechaYHora;
    }

    getFin() {
        const fecha = this.fechaYHora;
        const duracion = this.practica.getDuracionTurnoEnMins?.() ?? this.practica.duracionTurnoEnMins;
        return new Date(fecha.getTime() + duracion * 60 * 1000);
    }

    mismoMedico(otroTurno) {
        return this.medico.mismoMedico(otroTurno.getMedico());
    }

    atendidoPor(medico) {
        return this.medico.mismoMedico(medico);
    }

    solapadoCon(otroTurno) {
        if (!this.mismoMedico(otroTurno)) return false;
        return this.getInicio() < otroTurno.getFin() && this.getFin() > otroTurno.getInicio();
    }

    puedeSerCancelado() {
        const ahora = new Date();
        const diferenciaEnHoras = (this.fechaYHora.getTime() - ahora.getTime()) / (1000 * 60 * 60);
        return diferenciaEnHoras >= 1;
    }
    
    _validarEstado(estado, fechaActual) {
        const cancelacionTardia = (this.fechaYHora.getTime() - fechaActual.getTime()) / (1000 * 60 * 60) < 1;

        if (estado === EstadoTurno.CANCELADO && cancelacionTardia)  // puedo cambiarlo por puedeSerCancelado(), no quiero probar
            throw new CancelacionTardiaError();


        if (
            this.estadoTurno === EstadoTurno.CANCELADO ||
            this.estadoTurno === EstadoTurno.REALIZADO ||
            (estado === EstadoTurno.REALIZADO && this.estadoTurno !== EstadoTurno.CONFIRMADO)
        )
            throw new TransicionEstadoInvalidaError(this.estadoTurno, estado);

    }

    estaEntre(fecha1, fecha2){
        return this.fechaYHora <= fecha2 && this.fechaYHora >= fecha1
    }

    activo() {
        return this.estadoTurno === EstadoTurno.CONFIRMADO
            || this.estadoTurno === EstadoTurno.RESERVADO;
    }

    setCostoConPlan(costo) {
        this.costoConPlan = costo
    }

    getMedico() {
        return this.medico;
    }

    getPractica() {
        return this.practica;
    }

    esEnSede(sedeId) {
        return this.sede.esSede(sedeId);
    }

    toTurnoPacienteHistorial() {
        return {
            id: this.id,
            fechaYHora: this.fechaYHora,
            estado: this.estado,
            medico: {
                nombre: this.medico.nombre,
                matricula: this.medico.matricula,
            },
            practica: {
                nombre: this.practica.nombre,
            },
            sede: {
                nombre: this.sede.nombre,
            },
            costoConPlan: this.costoConPlan,
        };
    }

    toTurnoDisponible() {
        return {
            fechaYHora: this.fechaYHora,
            costoSinPlan: this.costoSinPlan,
            costoConPlan: this.costoConPlan,
            medico: {
                id: this.medico.id,
                nombre: this.medico.nombre,
            },
            practica: {
                id: this.practica.practica,
                nombre: this.practica.nombre,
                duracionMins: this.practica.duracionTurnoEnMins
            },
            sede: {
                id: this.sede.id,
                nombre: this.sede.nombre,
            },
        };
    }

    toAgendaDto() {
        const fechaHora = new Date(this.fechaYHora);
        const fechaISO = fechaHora.toISOString().split('T')[0];
        const horaInicio = fechaHora.toTimeString().slice(0, 5);
        const fechaFin = new Date(fechaHora.getTime() + (this.practica.duracionTurnoEnMins ?? 0) * 60 * 1000);
        const horaFin = fechaFin.toTimeString().slice(0, 5);

        return {
            id: this.id,
            paciente: this.paciente
                ? `${this.paciente.nombre} ${this.paciente.apellido}`
                : null,
            documento: this.paciente?.dni ?? null,
            servicio: this.practica.nombre,
            sede: this.sede.nombre,
            fecha: fechaISO,
            horaInicio,
            horaFin,
            estado: this.estadoTurno,
        }
    }
}