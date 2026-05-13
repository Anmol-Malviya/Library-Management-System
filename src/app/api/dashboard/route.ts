import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { Book } from "@/models/Book";
import { Student } from "@/models/Student";
import { IssueRecord } from "@/models/IssueRecord";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();

    const totalBooksObj = await Book.aggregate([
      { $group: { _id: null, total: { $sum: "$quantity" }, available: { $sum: "$availableQuantity" } } }
    ]);
    
    const totalBooks = totalBooksObj.length > 0 ? totalBooksObj[0].total : 0;
    const availableBooks = totalBooksObj.length > 0 ? totalBooksObj[0].available : 0;
    const issuedBooks = totalBooks - availableBooks;

    const totalStudents = await Student.countDocuments();

    // Recent activity (Last 5 issues/returns)
    const recentActivity = await IssueRecord.find()
      .populate("studentId", "name")
      .populate("bookId", "bookName")
      .sort({ updatedAt: -1 })
      .limit(5);

    return NextResponse.json({
      totalBooks,
      availableBooks,
      issuedBooks,
      totalStudents,
      recentActivity
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
