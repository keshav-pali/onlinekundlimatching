import mongoose, { Schema, Document } from "mongoose";

export interface ISeoPage extends Document {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  canonicalUrl?: string;
  content?: string;
  updatedAt: Date;
}

const SeoPageSchema = new Schema<ISeoPage>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    metaTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
    h1: { type: String, default: "" },
    canonicalUrl: { type: String, default: "" },
    content: { type: String, default: "" },
  },
  { timestamps: true }
);

export const SeoPage =
  mongoose.models.SeoPage || mongoose.model<ISeoPage>("SeoPage", SeoPageSchema);
