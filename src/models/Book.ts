import mongoose, { Schema, Document, models } from "mongoose";

export interface IBook extends Document {
  bookName: string;
  author: string;
  publication: string;
  category: string;
  quantity: number;
  availableQuantity: number;
  rackNumber: string;
}

const bookSchema = new Schema<IBook>(
  {
    bookName: { type: String, required: true },
    author: { type: String, required: true },
    publication: { type: String, required: true },
    category: { type: String, required: true },
    quantity: { type: Number, required: true, min: 0 },
    availableQuantity: { type: Number, required: true, min: 0 },
    rackNumber: { type: String, required: true },
  },
  { timestamps: true }
);

export const Book = models.Book || mongoose.model<IBook>("Book", bookSchema);
