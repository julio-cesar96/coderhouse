import OrderDao from '../daos/orderDao.js';
import BusinessDao from '../daos/businessDao.js';

class OrderController {
    async getAllOrders(req, res) {
        try {
            const orders = await OrderDao.getAllOrders();
            res.status(200).json(orders);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async getOrderById(req, res) {
        try {
            const order = await OrderDao.getOrderById(req.params.id);
            if (!order) {
                return res.status(404).json({ message: 'Order not found' });
            }
            res.status(200).json(order);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async createOrder(req, res) {
        try {
            const { userId, businessId, products } = req.body;
            const business = await BusinessDao.getBusinessById(businessId);
            if (!business) {
                return res.status(404).json({ message: 'Business not found' });
            }

            

            let totalPrice = 0;
            const orderProducts = [];
            for (const item of products) {
                if (business.products[item.productId]) {
                    const product = business.products[item.productId];
                    totalPrice += product.price * item.quantity;
                    orderProducts.push({ product, quantity: item.quantity });
                }
            }

            const orderData = {
                orderNumber: Date.now(),
                business: businessId,
                user: userId,
                products: orderProducts,
                totalPrice: totalPrice
            }

            const newOrder = await OrderDao.createOrder(orderData);
            res.status(201).json(newOrder);

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async updateOrder(req, res) {
        try {
            const updatedOrder = await OrderDao.updateOrder(req.params.id, req.body);
            if (!updatedOrder) {
                return res.status(404).json({ message: 'Order not found' });
            }
            res.status(200).json(updatedOrder);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async deleteOrder(req, res) {
        try {
            const deletedOrder = await OrderDao.deleteOrder(req.params.id);
            if (!deletedOrder) {
                return res.status(404).json({ message: 'Order not found' });
            }
            res.status(200).json({ message: 'Order deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

export default OrderController;