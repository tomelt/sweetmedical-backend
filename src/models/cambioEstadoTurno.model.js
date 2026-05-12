export class CambioEstadoTurno {
        constructor(fechaHoraCambio, estadoTurno, turno, usuario, motivo){
            this.fechaHoraCambio = fechaHoraCambio;
            this.estadoTurno = estadoTurno;
            this.turno = turno;
            this.usuario = usuario;
            this.motivo = motivo;
        }
}

export default CambioEstadoTurno;