import express from 'express';
import BusinessController from '../controllers/businessController.js';

const router = express.Router();

// Route to get all businesses
router.get('/businesses', BusinessController.getAllBusinesses);

// Route to get a specific business by ID
router.get('/businesses/:id', BusinessController.getBusinessById);

// Route to create a new business
router.post('/businesses', BusinessController.createBusiness);

// Route to update an existing business by ID
router.put('/businesses/:id', BusinessController.updateBusiness);

// Route to delete a business by ID
router.delete('/businesses/:id', BusinessController.deleteBusiness);

export default router;