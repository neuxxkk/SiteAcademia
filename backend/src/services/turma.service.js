const prisma = require('../utils/prisma');
const { NotFoundError, AppError } = require('../utils/errors');

async function listar() {
    const turmas = await prisma.turma.findMany({
        where: { ativa: true },
        include: {
            modalidade: { select: { id: true, nome: true } },
            professor: { select: { id: true, nome: true } },
            _count: { select: { matriculas: { where: { status: 'ativa' } } } }
        },
        orderBy: { modalidade: { nome: 'asc' } }
    });

    return turmas.map(t => ({
        ...t,
        vagasOcupadas: t._count.matriculas,
        vagasDisponiveis: t.capacidadeMaxima - t._count.matriculas,
        _count: undefined
    }));
}

async function buscarPorId(id) {
    const turma = await prisma.turma.findUnique({
        where: { id },
        include: {
            modalidade: { select: { id: true, nome: true } },
            professor: { select: { id: true, nome: true } },
            _count: { select: { matriculas: { where: { status: 'ativa' } } } }
        }
    });

    if (!turma) throw new NotFoundError('Turma não encontrada');

    return {
        ...turma,
        vagasOcupadas: turma._count.matriculas,
        vagasDisponiveis: turma.capacidadeMaxima - turma._count.matriculas,
        _count: undefined
    };
}

async function criar({ modalidadeId, professorId, diasSemana, horarioInicio, horarioFim, capacidadeMaxima }) {
    // Validar que o professor tem a modalidade
    const profMod = await prisma.professorModalidade.findUnique({
        where: {
            professorId_modalidadeId: { professorId, modalidadeId }
        }
    });
    if (!profMod) {
        throw new AppError('Professor não tem formação nesta modalidade');
    }

    return prisma.turma.create({
        data: { modalidadeId, professorId, diasSemana, horarioInicio, horarioFim, capacidadeMaxima },
        include: {
            modalidade: { select: { id: true, nome: true } },
            professor: { select: { id: true, nome: true } }
        }
    });
}

async function editar(id, data) {
    const turma = await prisma.turma.findUnique({ where: { id } });
    if (!turma) throw new NotFoundError('Turma não encontrada');

    if (data.professorId && data.modalidadeId) {
        const profMod = await prisma.professorModalidade.findUnique({
            where: {
                professorId_modalidadeId: {
                    professorId: data.professorId,
                    modalidadeId: data.modalidadeId
                }
            }
        });
        if (!profMod) {
            throw new AppError('Professor não tem formação nesta modalidade');
        }
    }

    return prisma.turma.update({
        where: { id },
        data,
        include: {
            modalidade: { select: { id: true, nome: true } },
            professor: { select: { id: true, nome: true } }
        }
    });
}

async function desativar(id) {
    const turma = await prisma.turma.findUnique({ where: { id } });
    if (!turma) throw new NotFoundError('Turma não encontrada');

    return prisma.turma.update({
        where: { id },
        data: { ativa: false }
    });
}

module.exports = { listar, buscarPorId, criar, editar, desativar };
