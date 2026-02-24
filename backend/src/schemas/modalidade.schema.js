const { z } = require('zod');

const modalidadeSchema = z.object({
    nome: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(100),
    descricao: z.string().optional()
});

module.exports = { modalidadeSchema };
