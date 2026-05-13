import { InvalidTimeError } from "../errors/medico.errores.js";

// Medico - Disponibilidad Horaria: Convirte un horario formato "hh:mm" a minutos
export function convertirAMinutos(sHorario) {
  const [hora, minutos] = sHorario.split(":").map((t) => Number(t));

  const condicionHora = (h) => h <= 23 && h >= 0;
  const condicionMinutos = (m) => m <= 59 && m >= 0;

  if (!condicionHora(hora) || !condicionMinutos(minutos))
    throw new InvalidTimeError();

  return hora * 60 + minutos;
}

export function combinarFechaYHora(fecha, horaYMinutos) {
  const [hora, minutos] = horaYMinutos.split(':').map(tiempo => Number(tiempo));
  const fechaCombinada = new Date(fecha);
  fechaCombinada.setHours(hora, minutos, 0, 0);

  return fechaCombinada;
}