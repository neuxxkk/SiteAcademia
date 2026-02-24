const router = require('express').Router();
const ctrl = require('../controllers/turmas.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const validate = require('../middlewares/validate.middleware');
const { turmaSchema } = require('../schemas/turma.schema');

router.get('/', ctrl.listar); // Público
router.get('/:id', authMiddleware, ctrl.buscarPorId);
router.post('/', authMiddleware, roleMiddleware('gerente'), validate(turmaSchema), ctrl.criar);
router.put('/:id', authMiddleware, roleMiddleware('gerente'), validate(turmaSchema), ctrl.editar);
router.patch('/:id/desativar', authMiddleware, roleMiddleware('gerente'), ctrl.desativar);

module.exports = router;
