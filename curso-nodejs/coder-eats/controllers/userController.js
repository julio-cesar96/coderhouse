import UserDAO from '../dao/usersDao.js';

const userDAO = new UserDAO();

class UsersController {
    async getAllUsers(request, response) {
        try {
            const users = await userDAO.getAllUsers();
            response.status(200).json(users);
        } catch (error) {
            response.status(500).json({ message: error.message });
        }
    }

    async getUserById(request, response) {
        try {
            const user = await userDAO.getUserById(request.params.id);
            if (!user) {
                return response.status(404).json({ message: 'User not found' });
            }
            response.status(200).json(user);
        } catch (error) {
            response.status(500).json({ message: error.message });
        }
    }

    async createUser(request, response) {
        try {
            const newUser = await userDAO.createUser(request.body);
            if (!newUser) {
                return response.status(400).json({ message: 'Failed to create user' });
            }
            response.status(201).json(newUser);
        } catch (error) {
            response.status(500).json({ message: error.message });
        }
    }

    async updateUser(request, response) {
        try {
            const updatedUser = await userDAO.updateUser(request.params.id, request.body);
            if (!updatedUser) {
                return response.status(404).json({ message: 'User not found' });
            }
            response.status(200).json(updatedUser);
        } catch (error) {
            response.status(500).json({ message: error.message });
        }
    }

    async deleteUser(request, response) {
        try {
            const deleted = await userDAO.deleteUser(request.params.id);
            if (!deleted) {
                return response.status(404).json({ message: 'User not found' });
            }
            response.status(200).json({ message: 'User deleted successfully' });
        } catch (error) {
            response.status(500).json({ message: error.message });
        }
    }
}

export default UsersController;