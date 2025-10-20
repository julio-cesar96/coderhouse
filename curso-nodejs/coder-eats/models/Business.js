import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
});

const businessSchema = new mongoose.Schema({
    name: { type: String, required: true },
    products: [productSchema],
}, { timestamps: true });

export default mongoose.model('Business', businessSchema);