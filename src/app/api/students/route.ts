import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { Student } from "@/models/Student";
import { getSession } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search");

    let query = {};
    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: "i" } },
          { enrollmentNumber: { $regex: search, $options: "i" } },
        ],
      };
    }

    const students = await Student.find(query).sort({ createdAt: -1 });
    return NextResponse.json(students);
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

    const existingStudent = await Student.findOne({ 
      $or: [{ enrollmentNumber: data.enrollmentNumber }, { email: data.email }]
    });

    if (existingStudent) {
      return NextResponse.json({ error: "Student with this enrollment number or email already exists" }, { status: 400 });
    }

    const student = await Student.create(data);
    return NextResponse.json(student, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
