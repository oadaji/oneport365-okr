import mongoose, { Document, Schema, Types } from "mongoose";

export interface ICheckIn extends Document {
  _id: Types.ObjectId;
  targetType: "objective" | "key_result";
  targetId: Types.ObjectId;
  author: string;
  note: string;
  status?: "on_track" | "at_risk" | "off_track";
  progressSnapshot?: number;
  mediaIds: Types.ObjectId[];
  createdAt: Date;
}

const checkInSchema = new Schema<ICheckIn>(
  {
    targetType: { type: String, enum: ["objective", "key_result"], required: true },
    targetId: { type: Schema.Types.ObjectId, required: true },
    author: { type: String, default: "" },
    note: { type: String, default: "" },
    status: { type: String, enum: ["on_track", "at_risk", "off_track"] },
    progressSnapshot: { type: Number },
    mediaIds: [{ type: Schema.Types.ObjectId, ref: "Media" }],
  },
  { timestamps: true }
);

export const CheckIn = mongoose.model<ICheckIn>("CheckIn", checkInSchema);
