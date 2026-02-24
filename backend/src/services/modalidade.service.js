const prisma = require('../utils/prisma');
const { NotFoundError, ConflictError, AppError } = require('../utils/errors');

async function listar() {
    return prisma.modalidade.findMany({
        where: { ativa: true },
        orderBy: { nome: 'asc' }
    });
}

async function criar({ nome, descricao }) {
    const existe = await prisma.modalidade.findUnique({ where: { nome } });
    if (existe) throw new ConflictError('Modalidade já existe');

    return prisma.modalidade.create({
        data: { nome, descricao }
    });
}

async function editar(id, { nome, descricao }) {
    const modalidade = await prisma.modalidade.findUnique({ where: { id } });
    if (!modalidade) throw new NotFoundError('Modalidade não encontrada');

    if (nome && nome !== modalidade.nome) {
        const existe = await prisma.modalidade.findUnique({ where: { nome } });
        if (existe) throw new ConflictError('Já existe uma modalidade com esse nome');
    }

    return prisma.modalidade.update({
        where: { id },
        data: { nome, descricao }
    });
}

async function desativar(id) {
    const modalidade = await prisma.modalidade.findUnique({ where: { id } });
    if (!modalidade) throw new NotFoundError('Modalidade não encontrada');

    const turmasAtivas = await prisma.turma.count({
        where: { modalidadeId: id, ativa: true }
    });
    if (turmasAtivas > 0) {
        throw new AppError('Não é possível desativar: existem turmas ativas usando esta modalidade');
    }

    return prisma.modalidade.update({
        where: { id },
        data: { ativa: false }
    });
}

module.exports = { listar, criar, editar, desativar };
