import mongoose, { Schema, Document, Model } from "mongoose";

export interface IChatLogInput {
  sessionId: string;
  language: "en" | "ml";
  userMessage: string;
  assistantReply: string;
  intent: string;
  engine: "ai-gateway" | "zamra-knowledge";
}

export interface IChatLogRecord extends IChatLogInput {
  id: string;
  createdAt: string;
}

export interface IChatLogDocument extends IChatLogInput, Document {
  createdAt: Date;
  updatedAt: Date;
}

const ChatLogSchema = new Schema<IChatLogDocument>(
  {
    sessionId: {
      type: String,
      required: true,
      index: true,
      trim: true
    },
    language: {
      type: String,
      default: "en",
      enum: ["en", "ml"]
    },
    userMessage: {
      type: String,
      required: true,
      maxlength: 2000
    },
    assistantReply: {
      type: String,
      required: true,
      maxlength: 4000
    },
    intent: {
      type: String,
      default: "general"
    },
    engine: {
      type: String,
      default: "zamra-knowledge",
      enum: ["ai-gateway", "zamra-knowledge"]
    }
  },
  {
    timestamps: true
  }
);

export const ChatLogModel: Model<IChatLogDocument> =
  mongoose.models.ChatLog ||
  mongoose.model<IChatLogDocument>("ChatLog", ChatLogSchema);
