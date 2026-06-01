import mongoose, { Document, Schema, Types } from "mongoose";

export interface IObjective extends Document {
  _id: Types.ObjectId;
  title: string;
  description: string;
  owner: string;
  teamId?: Types.ObjectId;
  period: string;
  status: "on_track" | "at_risk" | "off_track" | "completed" | "draft";
  progress: number;
  coverMediaId?: Types.ObjectId;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const objectiveSchema = new Schema<IObjective>(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    owner: { type: String, default: "" },
    teamId: { type: Schema.Types.ObjectId, ref: "Team" },
    period: { type: String, default: "" },
    status: {
      type: String,
      enum: ["on_track", "at_risk", "off_track", "completed", "draft"],
      default: "draft",
    },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    coverMediaId: { type: Schema.Types.ObjectId, ref: "Media" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Objective = mongoose.model<IObjective>("Objective", objectiveSchema);
