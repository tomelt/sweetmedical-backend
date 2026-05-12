export default class Medico{
    constructor(id, nombre, matricula){
        this.id = id;
        this.nombre = nombre;
        this.matricula = matricula;
        this.especialidades = [];
        this.disponibilidades = [];
    }
}