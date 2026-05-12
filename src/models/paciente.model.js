export default class Paciente {
    constructor(id, usuario, dni, nombre, obraSocial, plan){
        this.id = id;
        this.usuario = usuario;
        this.dni = dni;
        this.nombre = nombre;
        this.obraSocial = obraSocial;
        this.plan = plan;
    }

    toDto() {
        return {
        id: this._id,
        dni: this.dni,
        nombre: this.nombre,
        obraSocial: this.obraSocial.toDto(),
        plan: this.plan,
        };
    }

}