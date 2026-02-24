const pagamentoService = require('../services/pagamento.service');

async function listar(req, res, next) {
    try {
        const pagamentos = await pagamentoService.listarPorMes(req.query.mes);
        res.json(pagamentos);
    } catch (error) { next(error); }
}

async function listarMeus(req, res, next) {
    try {
        const pagamentos = await pagamentoService.listarMeusPagamentos(req.usuario.id);
        res.json(pagamentos);
    } catch (error) { next(error); }
}

async function confirmar(req, res, next) {
    try {
        const pagamento = await pagamentoService.confirmar(parseInt(req.params.id), req.usuario.id);
        res.json(pagamento);
    } catch (error) { next(error); }
}

async function cancelarConfirmacao(req, res, next) {
    try {
        const pagamento = await pagamentoService.cancelarConfirmacao(parseInt(req.params.id));
        res.json(pagamento);
    } catch (error) { next(error); }
}

async function gerarMensal(req, res, next) {
    try {
        const result = await pagamentoService.gerarPagamentosMensais();
        res.json({ message: `${result.criados} pagamentos gerados para ${result.mes}`, ...result });
    } catch (error) { next(error); }
}

module.exports = { listar, listarMeus, confirmar, cancelarConfirmacao, gerarMensal };
