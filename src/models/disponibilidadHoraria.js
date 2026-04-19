import convertirAMinutos from "../utils/disponibilidadesUtils"
class disponibilidadHoraria{
    constructor(diaSemana, horaDesde, horaHasta){
        this.diaSemana = diaSemana
        this.horaDesde = horaDesde
        this.horaHasta = horaHasta
        
        this.validarHorario()
    }

    validarHorario(){
        const minutosValidos = 23 * 60 + 59
        const desde = convertirAMinutos(this.horaDesde)
        const hasta = convertirAMinutos(this.horaHasta)

        if(desde >= hasta) throw new Error("Horario inválido")
    }
}