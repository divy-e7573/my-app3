import { NextResponse } from "next/server";

let students = [];

export async function POST(request) {
  const data = await request.json();

  const { name, email, phone, course, password } = data;

  if (!name || !email || !phone || !course || !password) {
    return NextResponse.json(
      { message: "All fields are required" },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { message: "Invalid email" },
      { status: 400 }
    );
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    return NextResponse.json(
      { message: "Invalid phone number" },
      { status: 400 }
    );
  }

  if (password.length < 8) {
    return NextResponse.json(
      { message: "Password must contain 8 characters or more" },
      { status: 400 }
    );
  }

  students.push({ name, email, phone, course });

  return NextResponse.json(
    { message: "Registration successful!" },
    { status: 201 }
  );
}