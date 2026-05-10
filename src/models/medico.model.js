export default class Medico{
    constructor(nombre, matricula){
        this.nombre = nombre;
        this.matricula = matricula;
        this.especialidades = [];
        this.disponibilidades = [];
    }
}