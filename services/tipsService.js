const Tips =require('../model/tips');

class TipsService{
    static async createTip(title, description) {
        try {
            const newTip = new Tips({ title, description });
            await newTip.save();
            return newTip;
        } catch (error) {
            
        }
}

    static async getAllTips() {
        try {
            const tips = await Tips.find();
            return tips;
        } catch (error) {
            throw new Error('Error fetching tips');
        }
    }
    static async getTipById(id) {
        try {
            const tip = await Tips.findById(id);
            if (!tip) {
                throw new Error('Tip not found');
            }
            return tip;
        } catch (error) {
            throw new Error('Error fetching tip');
        }
    }

    static async deleteTip(id) {
        try {
            const tip = await Tips.findById(id);
            if (!tip) {
                throw new Error('Tip not found');
            }
            
            await Tips.findByIdAndDelete(id);
            return { message: 'Tip deleted successfully' };
        } catch (error) {
            throw error;
        }
    }

}
module.exports = TipsService;