import mongoose, { Schema } from "mongoose";
export let userRole = {
    user: 'member',
    admin: 'admin'
}
const userSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: Object.values(userRole),
        default: userRole.user
    }
}, { timestamps: true })

const userModel = mongoose.models.User || mongoose.model("User", userSchema)

export default userModel