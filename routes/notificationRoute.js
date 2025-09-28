const router = require('express').Router();
const notificationController = require('../controllers/notificationController');

router.post('/createnotification', notificationController.createNotification);
router.get('/getnotifications', notificationController.getAllNotifications);
router.delete('/deletenotification/:id', notificationController.deleteNotification);


module.exports = router;
