import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { IssueRecord } from "@/models/IssueRecord";
import { Book } from "@/models/Book";
import { getSession } from "@/lib/auth";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    await connectDB();

    const issue = await IssueRecord.findById(id);
    if (!issue) {
      return NextResponse.json({ error: "Issue record not found" }, { status: 404 });
    }

    if (issue.status === "returned") {
      return NextResponse.json({ error: "Book is already returned" }, { status: 400 });
    }

    const returnDate = new Date();
    const dueDate = new Date(issue.dueDate);
    
    // Calculate fine: 5 per day after due date
    let finePaid = 0;
    if (returnDate > dueDate) {
      const diffTime = Math.abs(returnDate.getTime() - dueDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      finePaid = diffDays * 5;
    }

    issue.returnDate = returnDate;
    issue.status = "returned";
    issue.finePaid = finePaid;
    await issue.save();

    // Increase available quantity
    const book = await Book.findById(issue.bookId);
    if (book) {
      book.availableQuantity += 1;
      await book.save();
    }

    return NextResponse.json(issue);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
