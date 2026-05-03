import Turno from './turno.model.js';

export default class Agenda{
    /*
    * Permite generar turnos que posiblemente esten diponibles para este médico. Es necesario pasar las fechas entre las cuales se quieren
    * generar los turnos.
    * El servicio puede ser una especialidad o una practica, ambas contienen el atributo duracionTurnoMins.
    * */
    generarTurnos(prestacion, medico, fechaDesde, fechaHasta) {
        const turnos = [];
        const duracionTurnoMins = prestacion.getDuracionTurnoEnMins();

        const cursor = new Date(fechaDesde);

        while(cursor <= fechaHasta) {
            const diaTurnos = this._obtenerDia(cursor);
            const franjasHorariasDia = medico.disponibilidades.filter(d => d.getDiaSemana() === diaTurnos); // puede tener varios horarios definidos para un mismo día

            franjasHorariasDia.forEach(franja => {
                turnos.push(...this._dividirFranjaEnTurnos(cursor, franja, duracionTurnoMins, medico, prestacion));
            });

            cursor.setDate(cursor.getDate() + 1);
        }

        return turnos;
    }

    _obtenerDia(cursor) {
        const dias = [DiaSemana.DOMINGO, DiaSemana.LUNES, DiaSemana.MARTES, DiaSemana.MIERCOLES, DiaSemana.JUEVES, DiaSemana.VIERNES, DiaSemana.SABADO];
        const dia = cursor.getDay();

        return dias[dia];
    }

    _dividirFranjaEnTurnos(fecha, franja, duracionTurnoMins, medico, prestacion) {
        const turnosFranja = [];
        const fechaInicioFranja = this._combinarFechaYHora(fecha, franja.horaDesde);
        const fechaFinFranja = this._combinarFechaYHora(fecha, franja.horaHasta);

        let cursor = new Date(fechaInicioFranja);

        while(cursor <= fechaFinFranja) {
            const finAproximadoTurno = new Date(cursor.getTime() + duracionTurnoMins * 60 * 1000); // para no tomar que termine fuera del rango (que termine fuera de la horaHasta)

            if(finAproximadoTurno > fechaFinFranja) break;

            const fechaTurno = new Date(cursor);
            const turno = new Turno(medico, null, fechaTurno, franja.sede, prestacion, EstadoTurno.DISPONIBLE);

            turnosFranja.push(turno);

            cursor.setMinutes(cursor.getMinutes() + duracionTurnoMins);
        }

        return turnosFranja;
    }

    // TODO esta responsabilidad aca no me parece bien => debería ir en utils
    // TODO habría que revisar si no conviene tener o un objeto horario, o un DATE y sacar de ahi solo lahora, la fecha de la disponibilidad no debería importar
    _combinarFechaYHora(fecha, horaYMinutos) {
        const [hora, minutos] = horaYMinutos.split(':').map(tiempo => Number(tiempo));
        const fechaCombinada = new Date(fecha);
        fechaCombinada.setHours(hora, minutos, 0, 0);

        return fechaCombinada;
    }
}
