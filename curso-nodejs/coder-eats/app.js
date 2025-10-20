import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
const PORT = 8080;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS configuration
app.use(cors({
    origin: 'http://127.0.0.1:5500',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/coder-eats', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => {
    console.log('MongoDB connected');
})
.catch((err) => {
    console.error('MongoDB connection error:', err);
});

// Import routers (ESM)
import userRouter from './routes/user.js';
import businessRouter from './routes/business.js';
// import ordersRouter from './routes/orders.js'; // Uncomment and fix path if orders.js exists


// Use routers
app.use('/api/users', userRouter);
app.use('/api/business', businessRouter);
// app.use('/api/orders', ordersRouter); // Uncomment if orders.js exists

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});