import mongoose, { Schema, Document, Model } from "mongoose";

export type RequestedServiceType =
  | "venue-and-events"
  | "venue-only"
  | "event-management"
  | "rooms"
  | "site-visit";

export type OccasionType =
  | ""
  | "wedding"
  | "celebration"
  | "corporate"
  | "conference"
  | "exhibition"
  | "room-stay";

export type EnquiryStatusType =
  | "new"
  | "contacted"
  | "site-visit-scheduled"
  | "confirmed";

export type EnquirySourceType =
  | "contact-form"
  | "chat-engine"
  | "venue-concierge";

export interface IEnquiryInput {
  reference: string;
  requestedService: RequestedServiceType;
  occasion: OccasionType;
  preferredSpace: string;
  eventDate: string;
  guestCount: number;
  fullName: string;
  phone: string;
  email?: string;
  notes?: string;
  status?: EnquiryStatusType;
  source?: EnquirySourceType;
  language?: "en" | "ml";
}

export interface IEnquiryRecord extends IEnquiryInput {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface IEnquiryDocument extends IEnquiryInput, Document {
  createdAt: Date;
  updatedAt: Date;
}

const EnquirySchema = new Schema<IEnquiryDocument>(
  {
    reference: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true
    },
    requestedService: {
      type: String,
      default: "venue-and-events",
      enum: [
        "venue-and-events",
        "venue-only",
        "event-management",
        "rooms",
        "site-visit"
      ]
    },
    occasion: {
      type: String,
      default: "",
      enum: [
        "",
        "wedding",
        "celebration",
        "corporate",
        "conference",
        "exhibition",
        "room-stay"
      ]
    },
    preferredSpace: {
      type: String,
      default: "advise",
      trim: true
    },
    eventDate: {
      type: String,
      default: "",
      index: true,
      trim: true
    },
    guestCount: {
      type: Number,
      default: 0,
      min: 0,
      max: 25000
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 120
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 30
    },
    email: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
      maxlength: 160
    },
    notes: {
      type: String,
      default: "",
      trim: true,
      maxlength: 2000
    },
    status: {
      type: String,
      default: "new",
      enum: ["new", "contacted", "site-visit-scheduled", "confirmed"]
    },
    source: {
      type: String,
      default: "contact-form",
      enum: ["contact-form", "chat-engine", "venue-concierge"]
    },
    language: {
      type: String,
      default: "en",
      enum: ["en", "ml"]
    }
  },
  {
    timestamps: true
  }
);

EnquirySchema.index({ eventDate: 1, preferredSpace: 1 });

export const EnquiryModel: Model<IEnquiryDocument> =
  mongoose.models.Enquiry ||
  mongoose.model<IEnquiryDocument>("Enquiry", EnquirySchema);
