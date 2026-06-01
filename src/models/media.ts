import mongoose, { Document, Schema, Types } from "mongoose";

export interface IMedia extends Document {
  _id: Types.ObjectId;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  path: string;
  caption: string;
  uploadedBy: string;
  targetType: "objective" | "key_result" | "check_in";
  targetId?: Types.ObjectId;
  createdAt: Date;
}

const mediaSchema = new Schema<IMedia>(
  {
    filename: { type: String, required: true },
    originalName: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    path: { type: String, required: true },
    caption: { type: String, default: "" },
    uploadedBy: { type: String, default: "" },
    targetType: { type: String, enum: ["objective", "key_result", "check_in"] },
    targetId: { type: Schema.Types.ObjectId },
  },
  { timestamps: true }
);

export const Media = mongoose.model<IMedia>("Media", mediaSchema);
