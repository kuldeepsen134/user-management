import mongoose from "mongoose";
const { Schema } = mongoose;

const masterSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['master'],
        default: 'master',
    },
}, { timestamps: true });

const Master = mongoose.model('Master', masterSchema);

export default Master;