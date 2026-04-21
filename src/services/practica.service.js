export default class PracticaService {
    contructor({especialidadRepository = EspecialidadRepository.instance(),
               practicaRepository = PracticaRepository.instance()} = {}) {
        this.especialidadRepository = especialidadRepository;
        this.practicaRepository = practicaRepository;
    }

    findByIdAndTipoPrestacion(prestacionId, tipoPrestacion) {
        if(tipoPrestacion === TipoPrestacion.ESPECIALIDAD) this.especialidadRepository.findById(prestacionId);
        if(tipoPrestacion === TipoPrestacion.PRACTICA) this.practicaRepository.findById(prestacionId);
    }

    findPracticaById(practicaId) {
        return this.practicaRepository.findById(practicaId);
    }
}