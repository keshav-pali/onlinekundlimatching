import mongoose, { Schema, Document } from "mongoose";

export interface IChatHistory extends Document {
  sessionId: string;
  userMessage: string;
  aiReply: string;
  kundliSnapshot?: Record<string, unknown>;
  createdAt: Date;
}

const ChatHistorySchema = new Schema<IChatHistory>(
  {
    sessionId: { type: String, required: true, index: true },
    userMessage: { type: String, required: true },
    aiReply: { type: String, required: true },
    kundliSnapshot: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const ChatHistory =
  mongoose.models.ChatHistory || mongoose.model<IChatHistory>("ChatHistory", ChatHistorySchema);
