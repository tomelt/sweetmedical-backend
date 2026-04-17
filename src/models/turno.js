import { z } from "zod";
import cambioEstadoTurno from "./cambioEstadoTurno";

const TurnoSchema = z.object({
    id: z.string(),
    //medico: z.MedicoSchema(),
    //paciente: z.PacienteSchema;
    fecha: z.date(),
    //sede: z.SedeSchema(),
    //practica: z.PracticaSchema(),
    //estadoTurno: z.EstadoTurnoSchema(),
    historialEstados: z.array(z.any()).default([]),
    costo: z.number().nonnegative()
})

export default class Turno{
    constructor(id, medico, paciente,  
        fecha, sede, practica, 
        estadoTurno, historialEstados, costo){
        this.id = id;
        this.medico = medico;
        this.paciente = paciente;
        this.fecha = fecha;
        this.sede = sede;
        this.practica = practica;
        this.estadoTurno = estadoTurno;
        this.historialEstados = historialEstados;
        this.costoARS = costo;
    }

    actualizarEstado(nuevoEstado, quien, motivo){
        this.historialEstados.push(new cambioEstadoTurno(this.fecha, this.estadoTurno, this.id, quien, motivo));
        this.estadoTurno = nuevoEstado;
    }

}