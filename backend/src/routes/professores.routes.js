const router = require('express').Router();
const ctrl = require('../controllers/professores.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const validate = require('../middlewares/validate.middleware');
const { professorSchema } = require('../schemas/professor.schema');

router.get('/', authMiddleware, roleMiddleware('gerente'), ctrl.listar);
router.post('/', authMiddleware, roleMiddleware('gerente'), validate(professorSchema), ctrl.criar);
router.put('/:id', authMiddleware, roleMiddleware('gerente'), validate(professorSchema), ctrl.editar);
router.patch('/:id/desativar', authMiddleware, roleMiddleware('gerente'), ctrl.desativar);

module.exports = router;
