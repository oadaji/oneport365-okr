import mongoose, { Document, Schema, Types } from "mongoose";

export interface ITeam extends Document {
  _id: Types.ObjectId;
  name: string;
  color: string;
  members: string[];
  createdAt: Date;
  updatedAt: Date;
}

const teamSchema = new Schema<ITeam>(
  {
    name: { type: String, required: true },
    color: { type: String, default: "#7AB648" },
    members: [{ type: String }],
  },
  { timestamps: true }
);

export const Team = mongoose.model<ITeam>("Team", teamSchema);
