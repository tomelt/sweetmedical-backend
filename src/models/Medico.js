class Medico {
  constructor(id, usuario, matricula, nombre, especialidades) {
    this.id = id;
    this.usuario = usuario;
    this.matricula = matricula;
    this.nombre = nombre;
    this.especialidades = especialidades;
    this.practicas = [];
    this.sedes = [];
    this.disponibilidades = [];
  }

  definirDisponibilidad(nuevaDisponibilidad) {
    this.disponibilidades.push(nuevaDisponibilidad);
  }

  agregarSede(nuevaSede) {
    this.sedes.push(nuevaSede);
  }

  agregarPractica(nuevaPractica) {
    this.sedes.push(nuevaPractica);
  }

  agregarEspecialidad(nuevaEspecialidad) {
    this.especialidades.push(this.nuevaEspecialidad);
  }
}
