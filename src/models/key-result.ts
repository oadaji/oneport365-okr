import mongoose, { Document, Schema, Types } from "mongoose";

export interface IKeyResult extends Document {
  _id: Types.ObjectId;
  objectiveId: Types.ObjectId;
  title: string;
  metricType: "percentage" | "number" | "currency" | "boolean";
  startValue: number;
  targetValue: number;
  currentValue: number;
  unit: string;
  status: "on_track" | "at_risk" | "off_track" | "completed" | "not_started";
  owner: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const keyResultSchema = new Schema<IKeyResult>(
  {
    objectiveId: { type: Schema.Types.ObjectId, ref: "Objective", required: true },
    title: { type: String, required: true },
    metricType: {
      type: String,
      enum: ["percentage", "number", "currency", "boolean"],
      default: "percentage",
    },
    startValue: { type: Number, default: 0 },
    targetValue: { type: Number, default: 100 },
    currentValue: { type: Number, default: 0 },
    unit: { type: String, default: "" },
    status: {
      type: String,
      enum: ["on_track", "at_risk", "off_track", "completed", "not_started"],
      default: "not_started",
    },
    owner: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const KeyResult = mongoose.model<IKeyResult>("KeyResult", keyResultSchema);
