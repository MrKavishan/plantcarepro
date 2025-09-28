const NotificationService =require('../services/notificationService');


exports.createNotification = async (req, res) =>{
    try {
      const {title,message} = req.body;
      await NotificationService.createNotification(title,message);
      res.status(201).json({
        status:true,
        message:"Notification create succesfully"
      })
    } catch (error) {
        res.status(400).json({
            status:false,
            message:"notificatiion creation faild"
        })
    }
}

exports.getAllNotifications = async (req, res) => {
    try {
        const notifications = await NotificationService.getAllNotifications();
        res.status(200).json({
            status: true,
            data: notifications
        });
    } catch (error) {
        res.status(400).json({
            status: false,
            message: "Failed to retrieve notifications"
        });
    }
};

exports.deleteNotification = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await NotificationService.deleteNotification(id);
        res.status(200).json({
            status: true,
            message: result.message
        });
    } catch (error) {
        res.status(400).json({
            status: false,
            error: error.message
        });
    }
};