const router = require('express').Router();
const ctrl = require('../controllers/pagamentos.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

router.get('/', authMiddleware, roleMiddleware('gerente'), ctrl.listar);
router.get('/meus', authMiddleware, ctrl.listarMeus);
router.put('/:id/confirmar', authMiddleware, roleMiddleware('gerente'), ctrl.confirmar);
router.put('/:id/cancelar', authMiddleware, roleMiddleware('gerente'), ctrl.cancelarConfirmacao);
router.post('/gerar', authMiddleware, roleMiddleware('gerente'), ctrl.gerarMensal);

module.exports = router;
