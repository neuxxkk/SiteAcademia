const prisma = require('../utils/prisma');
const { NotFoundError, AppError } = require('../utils/errors');

async function listar(modalidadeId) {
    const where = { ativo: true };
    if (modalidadeId) {
        where.modalidades = { some: { modalidadeId: parseInt(modalidadeId) } };
    }

    return prisma.professor.findMany({
        where,
        include: {
            modalidades: {
                include: { modalidade: { select: { id: true, nome: true } } }
            }
        },
        orderBy: { nome: 'asc' }
    });
}

async function criar({ nome, telefone, modalidadeIds }) {
    return prisma.professor.create({
        data: {
            nome,
            telefone,
            modalidades: {
                create: modalidadeIds.map(modalidadeId => ({ modalidadeId }))
            }
        },
        include: {
            modalidades: {
                include: { modalidade: { select: { id: true, nome: true } } }
            }
        }
    });
}

async function editar(id, { nome, telefone, modalidadeIds }) {
    const professor = await prisma.professor.findUnique({ where: { id } });
    if (!professor) throw new NotFoundError('Professor não encontrado');

    // Atualizar modalidades: deletar antigas, criar novas
    return prisma.professor.update({
        where: { id },
        data: {
            nome,
            telefone,
            modalidades: {
                deleteMany: {},
                create: modalidadeIds.map(modalidadeId => ({ modalidadeId }))
            }
        },
        include: {
            modalidades: {
                include: { modalidade: { select: { id: true, nome: true } } }
            }
        }
    });
}

async function desativar(id) {
    const professor = await prisma.professor.findUnique({ where: { id } });
    if (!professor) throw new NotFoundError('Professor não encontrado');

    const turmasAtivas = await prisma.turma.count({
        where: { professorId: id, ativa: true }
    });
    if (turmasAtivas > 0) {
        throw new AppError('Não é possível desativar: professor tem turmas ativas');
    }

    return prisma.professor.update({
        where: { id },
        data: { ativo: false }
    });
}

module.exports = { listar, criar, editar, desativar };
