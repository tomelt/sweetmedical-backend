
class Medico{
    constructor(id, usuario, matricula, nombre, especialidades){
        this.id = id;
        this.usuario = usuario;
        this.matricula = matricula;
        this.nombre = nombre;
        this.especialidades = especialidades;
        this.practicas = [];
        this.sedes = [];
        this.disponibilidades = [];
    }
    
    definirDisponibilidad(DisponibilidadHoraria nuevaDisponibilidad){
        this.disponibilidades.push(nuevaDisponibilidad);
    }

    agregarSede(Sede nuevaSede){
        this.sedes.push(nuevaSede);
    }

    agregarPractica(Practica nuevaPractica){
        this.sedes.push(nuevaPractica);
    }

    agregarEspecialidad(Especialidad nuevaEspecialidad){
        this.especialidades.push(this.nuevaEspecialidad);
    }

}