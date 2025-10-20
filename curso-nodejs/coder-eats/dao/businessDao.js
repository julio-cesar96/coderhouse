import Business from '../models/Business.js';

class BusinessDao {
    async getAllBusinesses() {
        return await Business.find({});
    }

    async getBusinessById(businessId) {
        return await Business.findById(businessId);
    }

    async createBusiness(businessData) {
        const business = new Business(businessData);
        return await business.save();
    }

    async updateBusiness(businessId, businessData) {
        return await Business.findByIdAndUpdate(businessId, businessData, { new: true });
    }

    async deleteBusiness(businessId) {
        return await Business.findByIdAndDelete(businessId);
    }
}

export default BusinessDao;