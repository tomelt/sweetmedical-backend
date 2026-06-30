
export default class CoberturaPractica {
    constructor(practica, nivelCobertura, porcentajeCobertura) {
        this.practica = practica;
        this.nivelCobertura = nivelCobertura;
        this.porcentajeCobertura = porcentajeCobertura;
    }

    cubre(practica) {
        return this.practica.esLaMisma(practica) && this.porcentajeCobertura > 0;
    }

    costo(practica) {
        return parseFloat((practica.getCosto() * (1 - this.porcentajeCobertura / 100)).toFixed(2));
    }
}