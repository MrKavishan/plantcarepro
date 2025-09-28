const router = require('express').Router();
const TipsController = require('../controllers/tipsController');

router.post('/createtip', TipsController.createTip);
router.get('/getalltips', TipsController.getAllTips);
router.get('/gettip/:id', TipsController.getTipById);
router.delete('/deletetip/:id', TipsController.deleteTip);

module.exports = router;
