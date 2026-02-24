const { z } = require('zod');

const professorSchema = z.object({
    nome: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(200),
    telefone: z.string().max(20).optional(),
    modalidadeIds: z.array(z.number().int().positive()).min(1, 'Selecione pelo menos uma modalidade')
});

module.exports = { professorSchema };
