import mongoose, { Schema, Document, models } from "mongoose";

export interface IIssueRecord extends Document {
  studentId: mongoose.Types.ObjectId;
  bookId: mongoose.Types.ObjectId;
  issueDate: Date;
  returnDate: Date | null;
  dueDate: Date;
  status: "issued" | "returned";
  finePaid: number;
}

const issueRecordSchema = new Schema<IIssueRecord>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: "Student", required: true },
    bookId: { type: Schema.Types.ObjectId, ref: "Book", required: true },
    issueDate: { type: Date, required: true, default: Date.now },
    dueDate: { type: Date, required: true },
    returnDate: { type: Date, default: null },
    status: { type: String, enum: ["issued", "returned"], default: "issued" },
    finePaid: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const IssueRecord = models.IssueRecord || mongoose.model<IIssueRecord>("IssueRecord", issueRecordSchema);
