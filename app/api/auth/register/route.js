import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { email, password, username } = await request.json();
    const [existing] = await pool.query(
      "SELECT id FROM users WHERE email = ?",
      [email],
    );

    if (existing.length > 0) {
      return NextResponse.json(
        { message: "이미 사용 중인 이메일입니다." },
        { status: 400 },
      );
    }

    await pool.query(
      "INSERT INTO users (email, password, username) VALUES (?, ?, ?)",
      [email, password, username],
    );
    return NextResponse.json({ message: "회원가입 성공" }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "서버 오류" }, { status: 500 });
  }
}
