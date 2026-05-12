
import { MedicoModel } from "../schemas/bdSchemas/medico.schema.js";

export default class MedicoRepository {
  constructor() {
    this.medicoModel = MedicoModel;
  }
  //MEDICO --------------------------------------------------------------
  create(medico) {
    return this.medicoModel.create(medico);
  }

  delete(medicoId) {
    return this.medicoModel.findByIdAndUpdate(medicoId, { eliminado: true })
  }

  //SERVICIOS ---------------------------------------------------------------
  findMedicoById(medicoId) {
    return this.medicoModel.findById(medicoId);
  }

  addEspecialidad(medicoId, especialidad) {
    return this.medicoModel.findByIdAndUpdate(
      medicoId,
      {
        $addToSet: {
          especialidades: {
            _id: especialidad._id,
            nombre: especialidad.nombre
          }
        }
      },
      { new: true }
    )
  }

  deleteEspecialidad(medicoId, especialidadId) {
    return this.medicoModel.findOneAndUpdate(
      {
        _id: medicoId,
        "especialidades._id": especialidadId
      },
      {
        $set: {
          "especialidades.$.eliminado": true
        }
      },
      { new: true }
    );

  }

  addPractica(medicoId, practicaBd) {
    return this.medicoModel.findByIdAndUpdate(
      medicoId,
      {
        $addToSet: {
          practicas: practicaBd
        }
      },
      { new: true }
    )
  }

  updatePractica(medicoId, practicaId, nuevaPractica) {
    const set = {};

    if (nuevaPractica.duracionTurnoEnMins !== undefined) {
      set["practicas.$.duracionTurnoEnMins"] =
        nuevaPractica.duracionTurnoEnMins;
    }

    if (nuevaPractica.costo !== undefined) {
      set["practicas.$.costo"] = nuevaPractica.costo;
    }

    if (nuevaPractica.codigo !== undefined) {
      set["practicas.$.codigo"] = nuevaPractica.codigo;
    }

    return this.medicoModel.findOneAndUpdate(
      {
        _id: medicoId,
        "practicas._id": practicaId
      },
      {
        $set: set
      },
      { new: true }
    );
  }

  deletePractica(medicoId, practicaId) {
    return this.medicoModel.findOneAndUpdate(
      {
        _id: medicoId,
        "practicas._id": practicaId
      },
      {
        $set: {
          "practicas.$.eliminado": true
        }
      },
      { new: true }
    );
  }
    /*
    addDisponibilidad(medicoId, disponibilidadId) {
      return this.medicoModel.findByIdAndUpdate(
        medicoId,
        { $push: { disponibilidades: disponibilidadId } },
        { returnDocument: 'after' }
      );
    }
    
    findAllByMedicoId(idMedico) {
      return this.medicoModel.findById(idMedico)
        .populate('disponibilidades')
        .then((medico) => (medico ? medico.disponibilidades : []));
    }
    */
  }
/*/
import  Medico from "../models/medico.model.js";
import { DisponibilidadHoraria } from "../models/disponibilidadHoraria.model.js";
import Sede from "../models/sede.model.js";
import DiaSemana from "../models/diaSemana.model.js";
import Especialidad from "../models/especialidad.model.js";
import Practica from "../models/practica.model.js";


export class MedicoRepository {
  constructor() {
    // ─── Sedes ───────────────────────────────────────────────
    const sedeCentro = new Sede("1", "Sede Centro", "Av. Corrientes 1234, CABA");
    const sedePalermo = new Sede("2", "Sede Palermo", "Av. Santa Fe 3456, CABA");
    const sedeBelgrano = new Sede("3", "Sede Belgrano", "Av. Cabildo 2200, CABA");

    // ─── Prácticas ───────────────────────────────────────────
    // Cardiología
    const consultaCardio = new Practica("10", "CONS-CARD", "Consulta cardiológica", 30, 8000);
    const ecocardiograma = new Practica("11", "ECO-CARD", "Ecocardiograma", 45, 15000);
    const ergometria = new Practica("12", "ERG", "Ergometría", 60, 18000);

    // Traumatología
    const consultaTrauma = new Practica("20", "CONS-TRAUM", "Consulta traumatológica", 30, 7500);
    const infiltracion = new Practica("21", "INFILT", "Infiltración articular", 20, 12000);

    // Clínica
    const consultaClinica = new Practica("30", "CONS-CLIN", "Consulta clínica", 30, 6000);

    // ─── Especialidades (agrupan prácticas) ──────────────────
    const cardiologia = new Especialidad("1", "Cardiología", [consultaCardio, ecocardiograma, ergometria]);
    const traumatologia = new Especialidad("2", "Traumatología", [consultaTrauma, infiltracion]);
    const clinicaMedica = new Especialidad("3", "Clínica Médica", [consultaClinica]);

    // ─── Médico 1: Cardiólogo en Centro y Palermo ────────────
    const drPerez = new Medico("1", "jperez", "MP1234", "Dr. Juan Pérez", [cardiologia]);
    drPerez.practicas = [consultaCardio, ecocardiograma, ergometria];
    drPerez.sedes = [sedeCentro, sedePalermo];
    drPerez.disponibilidades = [
      new DisponibilidadHoraria(DiaSemana.LUNES, "09:00", "12:00", sedeCentro, "1"),
      new DisponibilidadHoraria(DiaSemana.MIERCOLES, "14:00", "18:00", sedeCentro, "2"),
      new DisponibilidadHoraria(DiaSemana.VIERNES, "08:00", "13:00", sedePalermo, "3"),
    ];

    // ─── Médico 2: Traumatóloga en Belgrano ──────────────────
    const draLopez = new Medico("2", "alopez", "MP5678", "Dra. Ana López", [traumatologia]);
    draLopez.practicas = [consultaTrauma, infiltracion];
    draLopez.sedes = [sedeBelgrano];
    draLopez.disponibilidades = [
      new DisponibilidadHoraria(DiaSemana.MARTES, "10:00", "13:00", sedeBelgrano, "4"),
      new DisponibilidadHoraria(DiaSemana.JUEVES, "15:00", "19:00", sedeBelgrano, "5"),
    ];

    // ─── Médico 3: Clínico + Cardio en Centro ────────────────
    const drGomez = new Medico("3", "rgomez", "MP9012", "Dr. Roberto Gómez", [clinicaMedica, cardiologia]);
    drGomez.practicas = [consultaClinica, consultaCardio];
    drGomez.sedes = [sedeCentro];
    drGomez.disponibilidades = [
      new DisponibilidadHoraria(DiaSemana.LUNES, "14:00", "20:00", sedeCentro, "6"),
      new DisponibilidadHoraria(DiaSemana.MARTES, "08:00", "12:00", sedeCentro, "7"),
      new DisponibilidadHoraria(DiaSemana.MIERCOLES, "08:00", "12:00", sedeCentro, "8"),
      new DisponibilidadHoraria(DiaSemana.JUEVES, "14:00", "20:00", sedeCentro, "9"),
    ];

    this.medicos = [drPerez, draLopez, drGomez];
    this.nextIdDisponibilidad = 10;
  }

  findMedicoById(medicoId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(this.medicos.find((medico) => medico.id === medicoId));
      });
    });
  }

  findAll() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(this.medicos);
      })
    })
  }

  saveDisponibilidad(medico, dataDisponibilidad){
    const { diaSemana, horaDesde, horaHasta, sede } = dataDisponibilidad;
    const unaSede = new Sede(sede.id, sede.nombre, sede.direccion);

    const disponibilidad = new DisponibilidadHoraria(diaSemana, horaDesde, horaHasta, unaSede, this.nextIdDisponibilidad.toString());
    medico.agregarDisponibilidad(disponibilidad);
    this.nextIdDisponibilidad++;

    return disponibilidad;
  }

  existeDisponibilidad(idDisponibilidad) {
    return this.medicos.some((medico) =>
      medico.tieneDisponibilidad(idDisponibilidad),
    );
  }
}
*/
