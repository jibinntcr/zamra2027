import mongoose, { Schema, Document, Model } from "mongoose";

export type BlogCategory =
  | "Weddings & Celebrations"
  | "Conferences & Exhibitions"
  | "Architecture & Planning"
  | "Venue Updates";

export interface IBlogPostInput {
  slug: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  content: string;
  coverImage: string;
  coverAlt?: string;
  category: BlogCategory;
  tags: string[];
  authorName: string;
  authorRole: string;
  readTimeMinutes: number;
  featured: boolean;
  published: boolean;
  seoTitle?: string;
  seoDescription?: string;
  publishedAt: string;
}

export interface IBlogPostRecord extends IBlogPostInput {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface IBlogPostDocument extends IBlogPostInput, Document {
  createdAt: Date;
  updatedAt: Date;
}

const BlogPostSchema = new Schema<IBlogPostDocument>(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
      lowercase: true
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200
    },
    subtitle: {
      type: String,
      default: "",
      trim: true,
      maxlength: 300
    },
    excerpt: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500
    },
    content: {
      type: String,
      required: true
    },
    coverImage: {
      type: String,
      required: true,
      trim: true
    },
    coverAlt: {
      type: String,
      default: "",
      trim: true
    },
    category: {
      type: String,
      default: "Weddings & Celebrations",
      enum: [
        "Weddings & Celebrations",
        "Conferences & Exhibitions",
        "Architecture & Planning",
        "Venue Updates"
      ]
    },
    tags: {
      type: [String],
      default: []
    },
    authorName: {
      type: String,
      default: "Zamra Editorial Desk",
      trim: true
    },
    authorRole: {
      type: String,
      default: "Events & Hospitality Team • Kalamassery, Kochi",
      trim: true
    },
    readTimeMinutes: {
      type: Number,
      default: 4,
      min: 1,
      max: 60
    },
    featured: {
      type: Boolean,
      default: false
    },
    published: {
      type: Boolean,
      default: true,
      index: true
    },
    seoTitle: {
      type: String,
      default: "",
      trim: true
    },
    seoDescription: {
      type: String,
      default: "",
      trim: true
    },
    publishedAt: {
      type: String,
      default: () => new Date().toISOString()
    }
  },
  {
    timestamps: true
  }
);

export const BlogPostModel: Model<IBlogPostDocument> =
  mongoose.models.BlogPost ||
  mongoose.model<IBlogPostDocument>("BlogPost", BlogPostSchema);
