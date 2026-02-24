const prisma = require('../utils/prisma');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../utils/jwt');
const { AppError, UnauthorizedError, ConflictError } = require('../utils/errors');

async function register({ nome, email, senha, telefone }) {
    const existe = await prisma.usuario.findUnique({ where: { email } });
    if (existe) throw new ConflictError('E-mail já cadastrado');

    const senhaHash = await bcrypt.hash(senha, 10);

    const usuario = await prisma.usuario.create({
        data: { nome, email, senhaHash, telefone, role: 'aluno' },
        select: { id: true, nome: true, email: true, role: true }
    });

    const tokens = await generateTokens(usuario);
    return { usuario, ...tokens };
}

async function login({ email, senha }) {
    const usuario = await prisma.usuario.findUnique({ where: { email } });
    if (!usuario || !usuario.ativo) throw new UnauthorizedError('E-mail ou senha inválidos');

    const senhaValida = await bcrypt.compare(senha, usuario.senhaHash);
    if (!senhaValida) throw new UnauthorizedError('E-mail ou senha inválidos');

    const payload = { id: usuario.id, nome: usuario.nome, email: usuario.email, role: usuario.role };
    const tokens = await generateTokens(payload);
    return { usuario: payload, ...tokens };
}

async function refresh(refreshTokenValue) {
    try {
        const decoded = verifyRefreshToken(refreshTokenValue);

        const stored = await prisma.refreshToken.findUnique({
            where: { token: refreshTokenValue }
        });
        if (!stored || stored.expiresAt < new Date()) {
            throw new UnauthorizedError('Refresh token inválido ou expirado');
        }

        // Rotação: deleta o antigo e gera novos
        await prisma.refreshToken.delete({ where: { id: stored.id } });

        const usuario = await prisma.usuario.findUnique({
            where: { id: decoded.id },
            select: { id: true, nome: true, email: true, role: true }
        });
        if (!usuario) throw new UnauthorizedError('Usuário não encontrado');

        const tokens = await generateTokens(usuario);
        return { usuario, ...tokens };
    } catch (error) {
        if (error instanceof UnauthorizedError) throw error;
        throw new UnauthorizedError('Refresh token inválido');
    }
}

async function logout(refreshTokenValue) {
    await prisma.refreshToken.deleteMany({
        where: { token: refreshTokenValue }
    });
}

async function generateTokens(usuario) {
    const payload = { id: usuario.id, email: usuario.email, role: usuario.role };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // Salvar refresh token no banco
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 dias

    await prisma.refreshToken.create({
        data: {
            token: refreshToken,
            usuarioId: usuario.id,
            expiresAt
        }
    });

    return { accessToken, refreshToken };
}

module.exports = { register, login, refresh, logout };
