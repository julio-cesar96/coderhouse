import User from '../models/Users.js';

class UserDAO {
    async getAllUsers() {
        return await User.find().populate('orders');
    }

    async getUserById(id) {
        return await User.findById(id).populate('orders');
    }

    async createUser(userData) {
        const user = new User(userData);
        return await user.save();
    }

    async updateUser(id, userData) {
        return await User.findByIdAndUpdate(id, userData, { new: true });
    }

    async deleteUser(id) {
        return await User.findByIdAndDelete(id);
    }
}

export default UserDAO;
