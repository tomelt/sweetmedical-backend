// Se usa en medico y disponibilidadHoraria
// Convirte un horario formato "hh:mm" a minutos
export default function convertirAMinutos(sHorario){
      const [hora, minutos] = sHorario.split(":").map(t => Number(t))
      return hora * 60 + minutos
    }