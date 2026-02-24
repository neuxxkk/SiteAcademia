const router = require('express').Router();
const ctrl = require('../controllers/matriculas.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.post('/', authMiddleware, ctrl.matricular);
router.get('/minhas', authMiddleware, ctrl.listarMinhas);
router.delete('/:id', authMiddleware, ctrl.cancelar);

module.exports = router;
