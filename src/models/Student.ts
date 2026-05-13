import mongoose, { Schema, Document, models } from "mongoose";

export interface IStudent extends Document {
  name: string;
  enrollmentNumber: string;
  branch: string;
  semester: string;
  mobileNumber: string;
  email: string;
}

const studentSchema = new Schema<IStudent>(
  {
    name: { type: String, required: true },
    enrollmentNumber: { type: String, required: true, unique: true },
    branch: { type: String, required: true },
    semester: { type: String, required: true },
    mobileNumber: { type: String, required: true },
    email: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

export const Student = models.Student || mongoose.model<IStudent>("Student", studentSchema);
