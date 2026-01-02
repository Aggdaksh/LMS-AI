import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("DB connected successfully")
  } catch (error) {
    console.error("DB error:", error.message)
    throw error
  }
};

export default connectDB;
