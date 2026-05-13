import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { Book } from "@/models/Book";
import { getSession } from "@/lib/auth";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    await connectDB();
    const book = await Book.findById(id);
    
    if (!book) return NextResponse.json({ error: "Book not found" }, { status: 404 });
    return NextResponse.json(book);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    await connectDB();
    const data = await req.json();
    
    // Check if quantity changed, might need to adjust availableQuantity but let client handle it for simplicity or calculate here.
    const oldBook = await Book.findById(id);
    if (!oldBook) return NextResponse.json({ error: "Book not found" }, { status: 404 });

    if (data.quantity !== undefined && data.quantity !== oldBook.quantity) {
      const diff = data.quantity - oldBook.quantity;
      data.availableQuantity = oldBook.availableQuantity + diff;
      if (data.availableQuantity < 0) {
         return NextResponse.json({ error: "Cannot reduce quantity below issued amount" }, { status: 400 });
      }
    }

    const book = await Book.findByIdAndUpdate(id, data, { new: true });
    
    return NextResponse.json(book);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    await connectDB();
    
    // We should ideally check if the book is issued before deleting.
    const book = await Book.findByIdAndDelete(id);
    if (!book) return NextResponse.json({ error: "Book not found" }, { status: 404 });
    
    return NextResponse.json({ message: "Book deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
