import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "name is required"],
        trim: true,
        maxlength: [100, "name cannot exceed 100 charecters"],
    },
    email: {
        type: String,
        required: [true, "email is required"],
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "please enter a valid email"]
    },
    subject: {
        type: String,
        required: [true, "subject is required"],
        trim: true,
        maxlength: [200, "subject cannot exceed 100 charecters"],
    },
    message: {
        type: String,
        required: [true, "message is required"],
        trim: true,
        maxlength: [1000, "message cannot exceed 100 charecters"],
    },
    status: {
        type: String,
        enum: ["new", "read", "replied"],
        default: "new"
    }
}, { timestamps: true })

const Contact = mongoose.models.Contact || mongoose.model("Contact", ContactSchema)

export default Contact