const { z } = require('zod');

const registerSchema = z.object({
    nome: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(200),
    email: z.string().email('E-mail inválido'),
    senha: z.string().min(8, 'Senha deve ter pelo menos 8 caracteres'),
    telefone: z.string().max(20).optional()
});

const loginSchema = z.object({
    email: z.string().email('E-mail inválido'),
    senha: z.string().min(1, 'Senha é obrigatória')
});

const refreshSchema = z.object({
    refreshToken: z.string().min(1, 'Refresh token é obrigatório')
});

module.exports = { registerSchema, loginSchema, refreshSchema };
