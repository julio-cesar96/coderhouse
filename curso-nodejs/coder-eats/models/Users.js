import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: String,
        enum: ['customer', 'admin'],
        default: 'customer'
    },
    orders: [{
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'Order',
    }]
}, { timestamps: true });

export default mongoose.model("User", userSchema
);