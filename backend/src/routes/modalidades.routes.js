const router = require('express').Router();
const ctrl = require('../controllers/modalidades.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const validate = require('../middlewares/validate.middleware');
const { modalidadeSchema } = require('../schemas/modalidade.schema');

router.get('/', ctrl.listar); // Público
router.post('/', authMiddleware, roleMiddleware('gerente'), validate(modalidadeSchema), ctrl.criar);
router.put('/:id', authMiddleware, roleMiddleware('gerente'), validate(modalidadeSchema), ctrl.editar);
router.patch('/:id/desativar', authMiddleware, roleMiddleware('gerente'), ctrl.desativar);

module.exports = router;
