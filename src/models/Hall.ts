import mongoose, { Schema, Document, Model } from "mongoose";

export interface IHallDocument extends Document {
  slug: string;
  badge: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  seatedCapacity: string;
  floatingCapacity: string;
  footprintLabel: string;
  footprintOrDining: string;
  highlights: string[];
  idealFor: string[];
  assetFlag?: string;
}

const HallSchema = new Schema<IHallDocument>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    badge: { type: String, required: true },
    name: { type: String, required: true },
    subtitle: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    seatedCapacity: { type: String, required: true },
    floatingCapacity: { type: String, required: true },
    footprintLabel: { type: String, required: true },
    footprintOrDining: { type: String, required: true },
    highlights: [{ type: String }],
    idealFor: [{ type: String }],
    assetFlag: { type: String }
  },
  { timestamps: true }
);

export const HallModel: Model<IHallDocument> =
  mongoose.models.Hall || mongoose.model<IHallDocument>("Hall", HallSchema);
