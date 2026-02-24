const router = require('express').Router();
const ctrl = require('../controllers/dashboard.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

router.get('/', authMiddleware, roleMiddleware('gerente'), ctrl.getDashboard);

module.exports = router;
