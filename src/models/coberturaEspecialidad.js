export default class CoberturaEspecialidad {

    constructor(especialidad, nivelDeCobertura) {
        this.especialidad = especialidad;
        this.nivelDeCobertura = nivelDeCobertura;
    }

    costoFinal(practica) {
        switch (this.nivelDeCobertura) {
            case TOTAL:
                return 0;
            case PARCIAL:
                return practica.costo * 0.5;
            case NO_CUIERTA:
                return practica;
            default:
                return 0;
        }
    }
}