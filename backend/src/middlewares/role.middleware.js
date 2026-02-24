const { ForbiddenError } = require('../utils/errors');

function roleMiddleware(...roles) {
    return (req, res, next) => {
        if (!req.usuario) {
            return res.status(401).json({ error: 'Não autenticado' });
        }

        if (!roles.includes(req.usuario.role)) {
            return next(new ForbiddenError('Você não tem permissão para acessar este recurso'));
        }

        next();
    };
}

module.exports = roleMiddleware;
