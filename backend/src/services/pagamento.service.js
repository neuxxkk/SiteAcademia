const prisma = require('../utils/prisma');
const { NotFoundError, AppError } = require('../utils/errors');

async function listarPorMes(mes) {
    // mes no formato YYYY-MM
    const mesRef = mes ? new Date(`${mes}-01`) : new Date(new Date().getFullYear(), new Date().getMonth(), 1);

    return prisma.pagamento.findMany({
        where: { mesReferencia: mesRef },
        include: {
            aluno: { select: { id: true, nome: true, email: true, telefone: true } },
            gerente: { select: { id: true, nome: true } }
        },
        orderBy: { aluno: { nome: 'asc' } }
    });
}

async function listarMeusPagamentos(alunoId) {
    return prisma.pagamento.findMany({
        where: { alunoId },
        orderBy: { mesReferencia: 'desc' }
    });
}

async function confirmar(pagamentoId, gerenteId) {
    const pagamento = await prisma.pagamento.findUnique({ where: { id: pagamentoId } });
    if (!pagamento) throw new NotFoundError('Pagamento não encontrado');

    if (pagamento.status === 'pago') {
        throw new AppError('Pagamento já foi confirmado');
    }

    return prisma.pagamento.update({
        where: { id: pagamentoId },
        data: {
            status: 'pago',
            dataPagamento: new Date(),
            confirmadoPor: gerenteId,
            confirmadoEm: new Date()
        }
    });
}

async function cancelarConfirmacao(pagamentoId) {
    const pagamento = await prisma.pagamento.findUnique({ where: { id: pagamentoId } });
    if (!pagamento) throw new NotFoundError('Pagamento não encontrado');

    if (pagamento.status !== 'pago') {
        throw new AppError('Pagamento não está confirmado');
    }

    return prisma.pagamento.update({
        where: { id: pagamentoId },
        data: {
            status: 'pendente',
            dataPagamento: null,
            confirmadoPor: null,
            confirmadoEm: null
        }
    });
}

// Gerar pagamentos pendentes para todos alunos com matrícula ativa
async function gerarPagamentosMensais() {
    const agora = new Date();
    const mesRef = new Date(agora.getFullYear(), agora.getMonth(), 1);
    const valorMensalidade = parseFloat(process.env.VALOR_MENSALIDADE || '120.00');

    // Buscar alunos com matrícula ativa que ainda não têm pagamento do mês
    const alunosAtivos = await prisma.matricula.findMany({
        where: { status: 'ativa' },
        select: { alunoId: true },
        distinct: ['alunoId']
    });

    let criados = 0;
    for (const { alunoId } of alunosAtivos) {
        const existe = await prisma.pagamento.findUnique({
            where: { alunoId_mesReferencia: { alunoId, mesReferencia: mesRef } }
        });

        if (!existe) {
            await prisma.pagamento.create({
                data: {
                    alunoId,
                    mesReferencia: mesRef,
                    valor: valorMensalidade,
                    status: 'pendente'
                }
            });
            criados++;
        }
    }

    return { criados, mes: mesRef.toISOString().substring(0, 7) };
}

// Marcar pagamentos atrasados (pendentes após dia 10)
async function marcarAtrasados() {
    const agora = new Date();
    if (agora.getDate() <= 10) return { atualizados: 0 };

    const mesRef = new Date(agora.getFullYear(), agora.getMonth(), 1);

    const result = await prisma.pagamento.updateMany({
        where: {
            mesReferencia: mesRef,
            status: 'pendente'
        },
        data: { status: 'atrasado' }
    });

    return { atualizados: result.count };
}

module.exports = {
    listarPorMes,
    listarMeusPagamentos,
    confirmar,
    cancelarConfirmacao,
    gerarPagamentosMensais,
    marcarAtrasados
};
