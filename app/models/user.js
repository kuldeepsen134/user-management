import mongoose, { Types } from "mongoose";
const { Schema } = mongoose;

const userSchema = new Schema({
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
    masterId: {
        type: Types.ObjectId,
    },
    
    role: {
        type: String,
        enum: ['user',],
        default: 'user',
    },

}, { timestamps: true });

const User = mongoose.model('User', userSchema);

export default User;