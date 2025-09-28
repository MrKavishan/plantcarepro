const TipsService = require('../services/tipsService');

exports.createTip = async (req, res) => {
    const { title, description } = req.body;
    try {
        const newTip = await TipsService.createTip(title, description);
        res.status(201).json(newTip);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getAllTips = async (req, res) => {
    try {
        const tips = await TipsService.getAllTips();
        res.status(200).json(tips);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getTipById = async (req, res) => {
    const { id } = req.params;
    try {
        const tip = await TipsService.getTipById(id);
        res.status(200).json(tip);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
exports.deleteTip = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await TipsService.deleteTip(id);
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
