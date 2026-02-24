const modalidadeService = require('../services/modalidade.service');

async function listar(req, res, next) {
    try {
        const modalidades = await modalidadeService.listar();
        res.json(modalidades);
    } catch (error) { next(error); }
}

async function criar(req, res, next) {
    try {
        const modalidade = await modalidadeService.criar(req.body);
        res.status(201).json(modalidade);
    } catch (error) { next(error); }
}

async function editar(req, res, next) {
    try {
        const modalidade = await modalidadeService.editar(parseInt(req.params.id), req.body);
        res.json(modalidade);
    } catch (error) { next(error); }
}

async function desativar(req, res, next) {
    try {
        await modalidadeService.desativar(parseInt(req.params.id));
        res.json({ message: 'Modalidade desativada com sucesso' });
    } catch (error) { next(error); }
}

module.exports = { listar, criar, editar, desativar };
