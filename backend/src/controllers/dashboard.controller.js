const prisma = require('../utils/prisma');

async function getDashboard(req, res, next) {
    try {
        const mesRef = new Date(new Date().getFullYear(), new Date().getMonth(), 1);

        const [totalAlunos, totalMatriculas, pagamentos] = await Promise.all([
            prisma.usuario.count({ where: { role: 'aluno', ativo: true } }),
            prisma.matricula.count({ where: { status: 'ativa' } }),
            prisma.pagamento.groupBy({
                by: ['status'],
                where: { mesReferencia: mesRef },
                _count: true,
                _sum: { valor: true }
            })
        ]);

        const stats = {
            totalAlunos,
            totalMatriculas,
            pagamentos: {
                pagos: 0,
                pendentes: 0,
                atrasados: 0,
                receitaMes: 0
            }
        };

        pagamentos.forEach(p => {
            if (p.status === 'pago') {
                stats.pagamentos.pagos = p._count;
                stats.pagamentos.receitaMes = parseFloat(p._sum.valor || 0);
            } else if (p.status === 'pendente') {
                stats.pagamentos.pendentes = p._count;
            } else if (p.status === 'atrasado') {
                stats.pagamentos.atrasados = p._count;
            }
        });

        res.json(stats);
    } catch (error) { next(error); }
}

module.exports = { getDashboard };
