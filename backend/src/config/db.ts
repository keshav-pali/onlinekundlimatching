import mongoose from "mongoose";

export async function connectDB(): Promise<boolean> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn("MONGODB_URI not set; running without MongoDB persistence.");
    return false;
  }

  try {
    await mongoose.connect(uri);
    console.log("MongoDB Atlas connected successfully");
    return true;
  } catch (err) {
    console.error("MongoDB Atlas connection error:", err);
    return false;
  }
}
