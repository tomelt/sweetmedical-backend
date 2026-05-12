export default class PracticaService {
  contructor({
    especialidadRepository = EspecialidadRepository.instance(),
    practicaRepository = PracticaRepository.instance(),
  } = {}) {
    this.especialidadRepository = especialidadRepository;
    this.practicaRepository = practicaRepository;
  }

  findByIdAndTipoPrestacion(prestacionId, tipoPrestacion) {
    if (tipoPrestacion === TipoPrestacion.ESPECIALIDAD)
      this.especialidadRepository.getById(prestacionId);
    if (tipoPrestacion === TipoPrestacion.PRACTICA)
      this.practicaRepository.getById(prestacionId);
  }

  findPracticaById(practicaId) {
    return this.practicaRepository.getById(practicaId);
  }
}
