import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { IssueRecord } from "@/models/IssueRecord";
import { Book } from "@/models/Book";
import { getSession } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const records = await IssueRecord.find()
      .populate("studentId")
      .populate("bookId")
      .sort({ createdAt: -1 });

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search");

    let filteredRecords = records;
    if (search) {
      const lowerSearch = search.toLowerCase();
      filteredRecords = records.filter(
        (record) =>
          (record.studentId?.name || "").toLowerCase().includes(lowerSearch) ||
          (record.studentId?.enrollmentNumber || "").toLowerCase().includes(lowerSearch) ||
          (record.bookId?.bookName || "").toLowerCase().includes(lowerSearch)
      );
    }

    return NextResponse.json(filteredRecords);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const data = await req.json();

    const book = await Book.findById(data.bookId);
    if (!book) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

    if (book.availableQuantity <= 0) {
      return NextResponse.json({ error: "Book is not available for issue" }, { status: 400 });
    }

    // Create the issue record
    const issue = await IssueRecord.create({
      studentId: data.studentId,
      bookId: data.bookId,
      issueDate: data.issueDate || new Date(),
      dueDate: data.dueDate,
      status: "issued"
    });

    // Reduce available quantity
    book.availableQuantity -= 1;
    await book.save();

    return NextResponse.json(issue, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
