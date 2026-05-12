//Deberiamos cambiarlo a como lo tenemos en zod?
const DiaSemana = Object.freeze({
  LUNES: "LUNES",
  MARTES: "MARTES",
  MIERCOLES: "MIERCOLES",
  JUEVES: "JUEVES",
  VIERNES: "VIERNES",
  SABADO: "SABADO",
  DOMINGO: "DOMINGO",
});

const dias = [
    DiaSemana.DOMINGO,
    DiaSemana.LUNES,
    DiaSemana.MARTES,
    DiaSemana.MIERCOLES,
    DiaSemana.JUEVES,
    DiaSemana.VIERNES,
    DiaSemana.SABADO
];

export function diaSemanaDe(fecha) {
  const dia = fecha.getDay();
  return dias[dia];
}

export default DiaSemana;
