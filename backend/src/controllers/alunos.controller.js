const prisma = require('../utils/prisma');

async function listar(req, res, next) {
    try {
        const { busca, status } = req.query;
        const where = { role: 'aluno' };

        if (busca) {
            where.OR = [
                { nome: { contains: busca, mode: 'insensitive' } },
                { email: { contains: busca, mode: 'insensitive' } }
            ];
        }

        const alunos = await prisma.usuario.findMany({
            where,
            select: {
                id: true, nome: true, email: true, telefone: true, ativo: true, createdAt: true,
                matriculas: {
                    where: { status: 'ativa' },
                    include: {
                        turma: {
                            include: { modalidade: { select: { nome: true } } }
                        }
                    }
                },
                pagamentos: {
                    where: {
                        mesReferencia: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
                    },
                    select: { status: true }
                }
            },
            orderBy: { nome: 'asc' }
        });

        // Filtrar por status de pagamento se solicitado
        let resultado = alunos.map(a => ({
            ...a,
            statusPagamentoMes: a.pagamentos[0]?.status || 'sem_registro',
            pagamentos: undefined
        }));

        if (status) {
            resultado = resultado.filter(a => a.statusPagamentoMes === status);
        }

        res.json(resultado);
    } catch (error) { next(error); }
}

async function buscarPorId(req, res, next) {
    try {
        const aluno = await prisma.usuario.findUnique({
            where: { id: parseInt(req.params.id) },
            select: {
                id: true, nome: true, email: true, telefone: true, ativo: true, createdAt: true,
                matriculas: {
                    include: {
                        turma: {
                            include: {
                                modalidade: { select: { nome: true } },
                                professor: { select: { nome: true } }
                            }
                        }
                    }
                },
                pagamentos: {
                    orderBy: { mesReferencia: 'desc' },
                    take: 12
                }
            }
        });

        if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });
        res.json(aluno);
    } catch (error) { next(error); }
}

async function editarPerfil(req, res, next) {
    try {
        const { nome, telefone } = req.body;
        const aluno = await prisma.usuario.update({
            where: { id: req.usuario.id },
            data: { nome, telefone },
            select: { id: true, nome: true, email: true, telefone: true }
        });
        res.json(aluno);
    } catch (error) { next(error); }
}

module.exports = { listar, buscarPorId, editarPerfil };
