const authService = require('../services/auth.service');

async function register(req, res, next) {
    try {
        const result = await authService.register(req.body);
        res.status(201).json(result);
    } catch (error) { next(error); }
}

async function login(req, res, next) {
    try {
        const result = await authService.login(req.body);
        res.json(result);
    } catch (error) { next(error); }
}

async function refresh(req, res, next) {
    try {
        const result = await authService.refresh(req.body.refreshToken);
        res.json(result);
    } catch (error) { next(error); }
}

async function logout(req, res, next) {
    try {
        await authService.logout(req.body.refreshToken);
        res.json({ message: 'Logout realizado com sucesso' });
    } catch (error) { next(error); }
}

module.exports = { register, login, refresh, logout };
