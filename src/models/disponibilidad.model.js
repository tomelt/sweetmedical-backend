import convertirAMinutos from "../utils/utils.js";
import { InvalidTimeError } from "../errors/medico.errors.js";

export default class Disponibilidad{
    constructor(dia, horaDesde, horaHasta, sede){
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

    
}