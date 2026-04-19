// Se usa en medico y disponibilidadHoraria
// Convirte un horario formato "hh:mm" a minutos
export default function convertirAMinutos(sHorario){
    const [hora, minutos] = sHorario.split(":").map(t => Number(t))
      
    const condicionHora = h => h <= 23 && h >= 0
    const condicionMinutos = m => m <= 59 && m >= 0
    
    if(!condicionHora(hora) || !condicionMinutos(minutos)) 
        throw new Error("Horario inválido")
      
    return hora * 60 + minutos
}