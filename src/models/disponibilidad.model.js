import convertirAMinutos from "../utils/utils.js";
import { InvalidTimeError } from "../errors/medico.errors.js";

export default class Disponibilidad{
    constructor(id, dia, horaDesde, horaHasta, sede){      
        this.id = id;
        this.dia = dia;
        this.sede = sede;
        this.validarHoras(horaDesde, horaHasta);
        this.horaDesde = horaDesde;
        this.horaHasta = horaHasta;
    }

    validarHoras(horaDesde, horaHasta){
        const desde = convertirAMinutos(horaDesde);
        const hasta = convertirAMinutos(horaHasta);

        if (desde >= hasta) throw new InvalidTimeError();
    }

    toDto() {
        return {
            id: this.id,
            dia: this.dia,
            horaDesde: this.horaDesde,
            horaHasta: this.horaHasta,
            sede: this.sede
        };
    }
}