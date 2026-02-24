const prisma = require('../utils/prisma');
const { NotFoundError, AppError, ConflictError } = require('../utils/errors');

async function matricular(alunoId, turmaId) {
    // 1. Verificar se turma existe e está ativa
    const turma = await prisma.turma.findUnique({
        where: { id: turmaId },
        include: {
            _count: { select: { matriculas: { where: { status: 'ativa' } } } }
        }
    });
    if (!turma || !turma.ativa) throw new NotFoundError('Turma não encontrada ou inativa');

    // 2. Verificar capacidade
    if (turma._count.matriculas >= turma.capacidadeMaxima) {
        throw new AppError('Turma lotada — sem vagas disponíveis');
    }

    // 3. Verificar se já está matriculado
    const existente = await prisma.matricula.findUnique({
        where: { alunoId_turmaId: { alunoId, turmaId } }
    });
    if (existente && existente.status === 'ativa') {
        throw new ConflictError('Você já está matriculado nesta turma');
    }

    // 4. Verificar débitos (2+ meses pendentes)
    const mesesPendentes = await prisma.pagamento.count({
        where: {
            alunoId,
            status: { in: ['pendente', 'atrasado'] }
        }
    });
    if (mesesPendentes >= 2) {
        throw new AppError('Não é possível se matricular: você possui pagamentos pendentes. Regularize sua situação.');
    }

    // 5. Verificar conflito de horários
    const minhasMatriculas = await prisma.matricula.findMany({
        where: { alunoId, status: 'ativa' },
        include: { turma: true }
    });

    for (const m of minhasMatriculas) {
        const outraTurma = m.turma;
        // Checar se há dias em comum
        const diasComuns = turma.diasSemana.filter(d => outraTurma.diasSemana.includes(d));
        if (diasComuns.length === 0) continue;

        // Checar sobreposição de horário
        if (turma.horarioInicio < outraTurma.horarioFim && turma.horarioFim > outraTurma.horarioInicio) {
            throw new AppError(
                `Conflito de horário com a turma "${outraTurma.id}" nos dias: ${diasComuns.join(', ')}`
            );
        }
    }

    // 6. Criar ou reativar matrícula
    if (existente) {
        return prisma.matricula.update({
            where: { id: existente.id },
            data: { status: 'ativa', canceladaEm: null },
            include: {
                turma: {
                    include: {
                        modalidade: { select: { nome: true } },
                        professor: { select: { nome: true } }
                    }
                }
            }
        });
    }

    return prisma.matricula.create({
        data: { alunoId, turmaId },
        include: {
            turma: {
                include: {
                    modalidade: { select: { nome: true } },
                    professor: { select: { nome: true } }
                }
            }
        }
    });
}

async function listarMinhas(alunoId) {
    return prisma.matricula.findMany({
        where: { alunoId, status: 'ativa' },
        include: {
            turma: {
                include: {
                    modalidade: { select: { id: true, nome: true } },
                    professor: { select: { id: true, nome: true } }
                }
            }
        },
        orderBy: { createdAt: 'desc' }
    });
}

async function cancelar(matriculaId, alunoId, isGerente = false) {
    const matricula = await prisma.matricula.findUnique({ where: { id: matriculaId } });
    if (!matricula) throw new NotFoundError('Matrícula não encontrada');

    // Só o próprio aluno ou gerente pode cancelar
    if (!isGerente && matricula.alunoId !== alunoId) {
        throw new AppError('Você não pode cancelar esta matrícula', 403);
    }

    if (matricula.status === 'cancelada') {
        throw new AppError('Matrícula já está cancelada');
    }

    return prisma.matricula.update({
        where: { id: matriculaId },
        data: { status: 'cancelada', canceladaEm: new Date() }
    });
}

module.exports = { matricular, listarMinhas, cancelar };
