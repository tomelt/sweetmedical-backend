export class Notificacion{
    id
    constructor(destinatario, remitente, mensaje, fechaHoraCreacion = new Date(), fechaHoraLeida = null, leida = false){
        this.destinatario = destinatario
        this.remitente = remitente
        this.mensaje = mensaje
        this.fechaHoraCreacion = fechaHoraCreacion
        this.fechaHoraLeida = fechaHoraLeida
        this.leida = leida
    }

    marcarComoLeida(){
        this.leida = true
        this.fechaHoraLeida = new Date()
    }

    estaLeida(){
        return this.leida
    }
}