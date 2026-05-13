import mongoose, { Schema, Document, models } from "mongoose";

export interface IAdmin extends Document {
  username: string;
  passwordHash: string;
}

const adminSchema = new Schema<IAdmin>(
  {
    username: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

export const Admin = models.Admin || mongoose.model<IAdmin>("Admin", adminSchema);
