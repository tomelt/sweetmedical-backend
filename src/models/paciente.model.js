export default class Paciente {
    constructor(id, usuario, dni, nombre, apellido, obraSocial, plan){
        this.id = id;
        this.usuario = usuario;
        this.dni = dni;
        this.nombre = nombre;
        this.apellido = apellido;
        this.obraSocial = obraSocial;
        this.plan = plan;
    }
}