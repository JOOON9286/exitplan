import pool from "@/lib/db";
import { signToken } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { email, password } = await req.json();
  const [rows] = await pool.query(
    "SELECT * FROM users WHERE email=? AND password=?",
    [email, password],
  );

  if (rows.length === 0)
    return NextResponse.json({ m: "Fail" }, { status: 401 });

  const token = signToken({ userId: rows[0].id, email: rows[0].email });
  const res = NextResponse.json({ m: "OK" });
  res.cookies.set("token", token, { httpOnly: true, path: "/" });
  return res;
}
