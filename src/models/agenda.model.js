import Turno from './turno.model.js';
import { diaSemanaDe } from './diaSemana.model.js';
import { combinarFechaYHora } from "../utils/utils.js";
import EstadoTurno from "./estadoTurno.model.js";

export default class Agenda{
    /*
    * Permite generar turnos que posiblemente esten diponibles para este médico. Es necesario pasar las fechas entre las cuales se quieren
    * generar los turnos.
    * El servicio puede ser una especialidad o una practica, ambas contienen el atributo duracionTurnoMins.
    * */
    generarTurnos(practica, medico, fechaDesde, fechaHasta) {
        const turnos = [];
        const duracionTurnoMins = practica.getDuracionTurnoEnMins();

        const cursor = new Date(fechaDesde);

        while(cursor <= fechaHasta) {
            const diaTurnos = diaSemanaDe(cursor);
            const franjasHorariasDia = medico.disponibilidades.filter(d => d.getDiaSemana() === diaTurnos); // puede tener varios horarios definidos para un mismo día

            franjasHorariasDia.forEach(franja => {
                turnos.push(...this._dividirFranjaEnTurnos(cursor, franja, duracionTurnoMins, medico, practica));
            });

            cursor.setDate(cursor.getDate() + 1);
        }

        return turnos;
    }

    _dividirFranjaEnTurnos(fecha, franja, duracionTurnoMins, medico, practica) {
        const turnosFranja = [];
        const fechaInicioFranja = combinarFechaYHora(fecha, franja.horaDesde);
        const fechaFinFranja = combinarFechaYHora(fecha, franja.horaHasta);

        let cursor = new Date(fechaInicioFranja);

        while(cursor <= fechaFinFranja) {
            const finAproximadoTurno = new Date(cursor.getTime() + duracionTurnoMins * 60 * 1000); // para no tomar que termine fuera del rango (que termine fuera de la horaHasta)

            if(finAproximadoTurno > fechaFinFranja) break;

            const fechaTurno = new Date(cursor);
            const turno = new Turno(null, medico, null, fechaTurno, franja.sede, practica, EstadoTurno.DISPONIBLE);
            //TODO este turno capaz podria ser otro tipo de modelo en realidad

            turnosFranja.push(turno);

            cursor.setMinutes(cursor.getMinutes() + duracionTurnoMins);
        }

        return turnosFranja;
    }
}
