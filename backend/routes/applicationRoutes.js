const router = require('express').Router();
const ctrl = require('../controllers/applicationController');
const protect = require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');

router.get('/', protect, admin, ctrl.getAll);
router.get('/mine', protect, ctrl.getMyApplications);
router.post('/', protect, ctrl.create);
router.patch('/:id/status', protect, admin, ctrl.updateStatus);
router.delete('/:id', protect, admin, ctrl.delete);

module.exports = router;
