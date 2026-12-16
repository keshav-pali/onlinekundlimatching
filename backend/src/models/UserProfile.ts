import mongoose, { Schema, Document } from "mongoose";

export interface IUserProfile extends Document {
  name: string;
  gender: "Male" | "Female";
  dob: string;
  time: string;
  place: string;
  latitude: number;
  longitude: number;
  timezone: string;
  createdAt: Date;
}

const UserProfileSchema = new Schema<IUserProfile>(
  {
    name: { type: String, required: true },
    gender: { type: String, enum: ["Male", "Female"], default: "Male" },
    dob: { type: String, required: true },
    time: { type: String, required: true },
    place: { type: String, required: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    timezone: { type: String, default: "Asia/Kolkata" },
  },
  { timestamps: true }
);

export const UserProfile =
  mongoose.models.UserProfile || mongoose.model<IUserProfile>("UserProfile", UserProfileSchema);
