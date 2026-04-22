import { z } from "zod";
import CambioEstadoTurno from "./cambioEstadoTurno";
import EstadoTurno from "./estadoTurno";

const TurnoSchema = z.object({
    id: z.string(),
    //medico: z.medicoSchema(),
    //paciente: z.pacienteSchema(),
    fecha: z.date(),
    //sede: z.SedeSchema(),
    //practica: z.PracticaSchema(),
    //estadoTurno: z.EstadoTurnoSchema(),
    historialEstados: z.array(z.any()).default([]),
    costo: z.number().nonnegative()
})

export default class Turno{
    constructor(id, medico, paciente, fecha, sede, practica, estadoTurno, historialEstados, costo) {
        this.id = id ?? null;
        this.medico = medico;
        this.paciente = paciente ?? null;
        this.fecha = fecha ?? new Date();
        this.sede = sede;

        if(practica == null) throw new Error(); // TODO crear error personalizado;

        this.practica = practica;
        this.estadoTurno = estadoTurno ?? EstadoTurno.DISPONIBLE;
        this.historialEstados = historialEstados ?? [];
        this.costo = costo ?? null;
    }

    actualizarEstado(nuevoEstado, quien, motivo){
        const fechaActual = new Date();

        this._validarEstado(nuevoEstado, fechaActual);

        this.historialEstados.push(
            new CambioEstadoTurno(fechaActual, nuevoEstado, quien, motivo)
        );

        this.estadoTurno = nuevoEstado;
        this.fecha = new Date()
    }

    solapadoCon(otroTurno) {
        const mismoMedico = this.medico.getId() === otroTurno.getMedico().getId();

        const inicioTurno = this.fecha.getTime()
        const finTurno = inicioTurno + this.practica.getDuracionTurnoEnMins() * 60 * 1000;

        const inicioOtroTurno = otroTurno.getFecha().getTime();
        const finOtroTurno = inicioOtroTurno + otroTurno.getPractica().getDuracionTurnoEnMins() * 60 * 1000;

        // Es la negacion de:
        // - Este turno no empieza antes de que el otro termine
        // - Este turno no termina despues de que el otro empiece
        const horarioSolapado = inicioTurno < finOtroTurno && finTurno > inicioOtroTurno;

        return mismoMedico && horarioSolapado;
    }

    _validarEstado(estado, fechaActual) {
        const cancelacionTardia = (this.fecha.getTime() - fechaActual.getTime()) / (1000 * 60 * 60) < 1;

        if(estado === EstadoTurno.CANCELADO && cancelacionTardia)
            throw Error(); //TODO crear error personalizado para esto;

        if(estado !== EstadoTurno.CANCELADO && this.estadoTurno === EstadoTurno.CANCELADO)
            throw Error(); //TODO crear error personalizado para esto;
    }

    estaEntre(fecha1, fecha2){
        console.log("Comparacion entre fechas: \n Fecha1=", fecha1, " Fecha2=", fecha2)
        return this.fecha < fecha2 && this.fecha > fecha1
    }

    setCosto(costo) {
        this.costo = costo;
    }

    getFecha() {
        return this.fecha;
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

}