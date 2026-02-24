const matriculaService = require('../services/matricula.service');

async function matricular(req, res, next) {
    try {
        const matricula = await matriculaService.matricular(req.usuario.id, req.body.turmaId);
        res.status(201).json(matricula);
    } catch (error) { next(error); }
}

async function listarMinhas(req, res, next) {
    try {
        const matriculas = await matriculaService.listarMinhas(req.usuario.id);
        res.json(matriculas);
    } catch (error) { next(error); }
}

async function cancelar(req, res, next) {
    try {
        const isGerente = req.usuario.role === 'gerente';
        const matricula = await matriculaService.cancelar(
            parseInt(req.params.id),
            req.usuario.id,
            isGerente
        );
        res.json({ message: 'Matrícula cancelada', matricula });
    } catch (error) { next(error); }
}

module.exports = { matricular, listarMinhas, cancelar };
