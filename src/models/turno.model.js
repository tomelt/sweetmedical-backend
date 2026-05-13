import CambioEstadoTurno from "./cambioEstadoTurno.model.js";
import EstadoTurno from "./estadoTurno.model.js";
import { CancelacionTardiaError, TransicionEstadoInvalidaError, PracticaRequeridaError } from "../errors/turno.errors.js";

export default class Turno {
    constructor(id, medico, paciente, fecha, sede, practica, estadoTurno, historialEstados, costo) {
        this.id = id ?? null;
        this.medico = medico;
        this.paciente = paciente ?? null;
        this.fechaYHora = fecha ?? new Date();
        this.sede = sede;

        if(practica == null) throw new PracticaRequeridaError();

        this.practica = practica;
        this.estadoTurno = estadoTurno ?? EstadoTurno.DISPONIBLE;
        this.historialEstados = historialEstados ?? [];
        this.costo = costo ?? null;
    }

toDto() {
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
        this.fechaYHora = new Date()
    }

    getInicio() {
        return this.fechaYHora;
    }

    getFin() {
        return new Date(
            this.fechaYHora.getTime() + this.practica.getDuracionTurnoEnMins() * 60 * 1000
        );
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


        if (estado !== EstadoTurno.CANCELADO && this.estadoTurno === EstadoTurno.CANCELADO)
            throw new TransicionEstadoInvalidaError(this.estadoTurno, estado);

    }

    estaEntre(fecha1, fecha2){
        console.log("Comparacion entre fechas: \n Fecha1=", fecha1, " Fecha2=", fecha2)
        return this.fechaYHora <= fecha2 && this.fechaYHora >= fecha1
    }

    activo() {
        return this.estadoTurno === EstadoTurno.CONFIRMADO
            || this.estadoTurno === EstadoTurno.RESERVADO;
    }

    setCosto(costo) {
        this.costo = costo;
    }

    getFecha() {
        return this.fechaYHora;
    }

    getPractica() {
        return this.practica;
    }

    getMedico() {
        return this.medico;
    }

    getPaciente(){
        return this.paciente;
    }

    getSede(){
        return this.sede;
    }
    
    getCosto(){
        return this.costo;
    }

    esEnSede(sedeId) {
        return this.sede.esSede(sedeId);
    }

    toTurnoDisponible() {
        return {
            fechaYHora: this.fechaYHora,
            costo: this.costo,
            medico: {
                id: this.medico.id,
                nombre: this.medico.nombre,
            },
            practica: {
                id: this.practica.id,
                nombre: this.practica.nombre,
                duracionMins: this.practica.duracionTurnoEnMins
            },
            sede: {
                id: this.sede.id,
                nombre: this.sede.nombre,
            },
        };
    }
}