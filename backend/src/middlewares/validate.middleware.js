function validate(schema) {
    return (req, res, next) => {
        try {
            const result = schema.safeParse(req.body);
            if (!result.success) {
                const errors = result.error.errors.map(e => ({
                    campo: e.path.join('.'),
                    mensagem: e.message
                }));
                return res.status(400).json({ error: 'Dados inválidos', detalhes: errors });
            }
            req.body = result.data;
            next();
        } catch (error) {
            next(error);
        }
    };
}

module.exports = validate;
