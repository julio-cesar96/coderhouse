import Order from '../models/orderModel.js';

class OrderDao {
    async getAllOrders() {
        return await Order.find()
        .populate('userId', 'name email')
        .populate('businessId', 'name address')
        .populate('items.productId', 'name price'); 
    }

    async getOrderById(orderId) {
        return await Order.findById(orderId)
        .populate('userId', 'name email')
        .populate('businessId', 'name address')
        .populate('items.productId', 'name price'); 
    }

    async createOrder(orderData) {
        const order = new Order(orderData);
        return await order.save();
    }

    async updateOrder(orderId, orderData) {
        return await Order.findByIdAndUpdate(orderId, orderData, { new: true });
    }

    async deleteOrder(orderId) {
        return await Order.findByIdAndDelete(orderId);
    }
}

export default OrderDao;