import mongoose, { Schema, Document, Model } from "mongoose";
import type { OccasionCategory } from "@/data/zamra-data";

export interface IGalleryItemDocument extends Document {
  photoId: string;
  src: string;
  webp: string;
  width: number;
  height: number;
  category: OccasionCategory;
  occasionLabel: string;
  hall: string;
  title: string;
  caption: string;
  featured: boolean;
}

const GalleryItemSchema = new Schema<IGalleryItemDocument>(
  {
    photoId: { type: String, required: true, unique: true, index: true },
    src: { type: String, required: true },
    webp: { type: String, required: true },
    width: { type: Number, default: 970 },
    height: { type: Number, default: 647 },
    category: {
      type: String,
      required: true,
      enum: ["weddings", "conferences", "exhibitions", "venue"],
      index: true
    },
    occasionLabel: { type: String, required: true },
    hall: { type: String, required: true },
    title: { type: String, required: true },
    caption: { type: String, required: true },
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const GalleryItemModel: Model<IGalleryItemDocument> =
  mongoose.models.GalleryItem ||
  mongoose.model<IGalleryItemDocument>("GalleryItem", GalleryItemSchema);
