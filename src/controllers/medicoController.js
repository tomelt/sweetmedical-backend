
require('.server')
// Get : dame todos los horarios disponibles

PATH_MEDICOS = "/medicos"


app.get("/medicos/:medicoId/disponibilidadess", (req, res) => {
    const medicoId = req.params.medicoId
    constmedico = medicos.find(m => m.id === medicoId)

    if (!medico) {
        return res.status(404).json( {'Medico no encontrado'} )
    }
    
    res.json(disponibilidades)
})




