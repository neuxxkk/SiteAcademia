const router = require('express').Router();
const ctrl = require('../controllers/alunos.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

router.get('/', authMiddleware, roleMiddleware('gerente'), ctrl.listar);
router.get('/:id', authMiddleware, roleMiddleware('gerente'), ctrl.buscarPorId);
router.put('/perfil', authMiddleware, ctrl.editarPerfil);

module.exports = router;
