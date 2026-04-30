import { Medico } from "../models/medico.model.js";
import { DisponibilidadHoraria } from "../models/disponibilidadHoraria.model.js";
import { Sede } from "../models/sede.model.js";
import {
  DisponibilidadAlreadyExistsError,
  InvalidTimeError,
} from "../errors/medico.errores.js";

describe("Funcionamiento de disponibilidad horaria", () => {
  const sede = new Sede(1, "sede1", "dir1");

  test("Se intenta crear una disponibilidad con horaDesde > horaHasta y falla", () => {
    expect(
      () => new DisponibilidadHoraria("LUNES", "16:00", "12:00", sede, 1),
    ).toThrow(InvalidTimeError);
  });

  test("Se intenta crear una disponibilidad con un horario inexistente y falla", () => {
    expect(
      () => new DisponibilidadHoraria("LUNES", "10:89", "12:00", sede, 1),
    ).toThrow(InvalidTimeError);
  });
});

describe("Funcionaminto médico", () => {
  const medico = new Medico("1", "usuario1", "MP1234", "Dr. Pérez", []);
  const sede = new Sede(1, "sede1", "dir1");
  const disponibilidad1 = new DisponibilidadHoraria(
    "LUNES",
    "12:00",
    "16:00",
    sede,
    1,
  );
  medico.agregarDisponibilidad(disponibilidad1);

  const disponibilidad2 = new DisponibilidadHoraria(
    "MARTES",
    "12:00",
    "16:00",
    sede,
    2,
  ); //BIEN
  const disponibilidad3 = new DisponibilidadHoraria(
    "LUNES",
    "12:00",
    "16:00",
    sede,
    3,
  ); // ERROR DUPLICADO
  const disponibilidad4 = new DisponibilidadHoraria(
    "LUNES",
    "14:00",
    "16:00",
    sede,
    4,
  ); // ERROR HORARIO SE SOLAPAN

  test("Un medico añade una disponibilidad nueva", () => {
    medico.agregarDisponibilidad(disponibilidad2);
    expect(medico.disponibilidades.length).toBe(2);
  });

  test("Un medico intenta añadir una disponibilidad duplicada y falla", () => {
    expect(() => medico.agregarDisponibilidad(disponibilidad2)).toThrow(
      DisponibilidadAlreadyExistsError,
    );
  });

  test("Un medico intenta añadir una disponibilidad con horarios que se solapan y falla", () => {
    expect(() => medico.agregarDisponibilidad(disponibilidad3)).toThrow(
      DisponibilidadAlreadyExistsError,
    );
  });

  test("Se busca la disponibilidad de id: 1 del médico que existe", () => {
    expect(medico.tieneDisponibilidad(1)).toBeTruthy();
  });
});
