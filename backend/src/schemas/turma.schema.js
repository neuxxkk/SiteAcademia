const { z } = require('zod');

const diasValidos = ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'];
const horarioRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

const turmaSchema = z.object({
    modalidadeId: z.number().int().positive('Modalidade é obrigatória'),
    professorId: z.number().int().positive('Professor é obrigatório'),
    diasSemana: z.array(z.enum(diasValidos)).min(1, 'Selecione pelo menos um dia'),
    horarioInicio: z.string().regex(horarioRegex, 'Formato de horário inválido (HH:MM)'),
    horarioFim: z.string().regex(horarioRegex, 'Formato de horário inválido (HH:MM)'),
    capacidadeMaxima: z.number().int().min(1, 'Capacidade deve ser pelo menos 1').max(100)
});

module.exports = { turmaSchema };
