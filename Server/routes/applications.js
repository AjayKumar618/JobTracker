const express = require('express');
const router = express.Router();
const controller = require('../controllers/applicationController');

router.get('/', controller.getApplications);
router.get('/stats', controller.getStats);
router.get('/:id', controller.getApplication);
router.post('/', controller.createApplication);
router.put('/:id', controller.updateApplication);
router.patch('/:id', controller.updateApplication);
router.delete('/:id', controller.deleteApplication);

module.exports = router;
