const turmaService = require('../services/turma.service');

async function listar(req, res, next) {
    try {
        const turmas = await turmaService.listar();
        res.json(turmas);
    } catch (error) { next(error); }
}

async function buscarPorId(req, res, next) {
    try {
        const turma = await turmaService.buscarPorId(parseInt(req.params.id));
        res.json(turma);
    } catch (error) { next(error); }
}

async function criar(req, res, next) {
    try {
        const turma = await turmaService.criar(req.body);
        res.status(201).json(turma);
    } catch (error) { next(error); }
}

async function editar(req, res, next) {
    try {
        const turma = await turmaService.editar(parseInt(req.params.id), req.body);
        res.json(turma);
    } catch (error) { next(error); }
}

async function desativar(req, res, next) {
    try {
        await turmaService.desativar(parseInt(req.params.id));
        res.json({ message: 'Turma desativada com sucesso' });
    } catch (error) { next(error); }
}

module.exports = { listar, buscarPorId, criar, editar, desativar };
