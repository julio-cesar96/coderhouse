import BusinessDao from '../dao/businessDao.js';

class BusinessController {
    static async getAllBusinesses(req, res) {
        try {
            const businesses = await BusinessDao.getAllBusinesses();
            res.status(200).json(businesses);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching businesses', error });
        }
    }

    static async getBusinessById(req, res) {
        const { id } = req.params;
        try {
            const business = await businessDao.getBusinessById(id);
            if (business) {
                res.status(200).json(business);
            } else {
                res.status(404).json({ message: 'Business not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error fetching business', error });
        }
    }

    static async createBusiness(req, res) {
        const newBusiness = req.body;
        try {
            const createdBusiness = await businessDao.createBusiness(newBusiness);
            res.status(201).json(createdBusiness);
        } catch (error) {
            res.status(500).json({ message: 'Error creating business', error });
        }
    }

    static async updateBusiness(req, res) {
        const { id } = req.params;
        const updatedData = req.body;
        try {
            const updatedBusiness = await businessDao.updateBusiness(id, updatedData);
            if (updatedBusiness) {
                res.status(200).json(updatedBusiness);
            } else {
                res.status(404).json({ message: 'Business not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error updating business', error });
        }
    }

    static async deleteBusiness(req, res) {
        const { id } = req.params;
        try {
            const deletedBusiness = await businessDao.deleteBusiness(id);
            if (deletedBusiness) {
                res.status(204).send();
            } else {
                res.status(404).json({ message: 'Business not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error deleting business', error });
        }
    }
}

export default BusinessController;