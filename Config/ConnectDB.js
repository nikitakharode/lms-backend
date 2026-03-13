import mongoose from "mongoose";

export const connectDB = async () => {
  const dbURL = process.env.MONGO_URL;
  try {
    const conn = await mongoose.connect(dbURL);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};
