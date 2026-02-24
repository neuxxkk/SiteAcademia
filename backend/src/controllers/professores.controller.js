const professorService = require('../services/professor.service');

async function listar(req, res, next) {
    try {
        const professores = await professorService.listar(req.query.modalidade);
        res.json(professores);
    } catch (error) { next(error); }
}

async function criar(req, res, next) {
    try {
        const professor = await professorService.criar(req.body);
        res.status(201).json(professor);
    } catch (error) { next(error); }
}

async function editar(req, res, next) {
    try {
        const professor = await professorService.editar(parseInt(req.params.id), req.body);
        res.json(professor);
    } catch (error) { next(error); }
}

async function desativar(req, res, next) {
    try {
        await professorService.desativar(parseInt(req.params.id));
        res.json({ message: 'Professor desativado com sucesso' });
    } catch (error) { next(error); }
}

module.exports = { listar, criar, editar, desativar };
