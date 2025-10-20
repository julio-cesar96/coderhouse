import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    orderNumber: { type: String, required: true, unique: true },
    businessId: { type: mongoose.Schema.Types.ObjectId, ref: "Business", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    products: [{
        name: String,
        price: Number,
        quantity: Number,
        description: String
    }],
    totalAmount: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'preparing', 'delivering', 'completed', 'cancelled'], default: 'pending' },
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);