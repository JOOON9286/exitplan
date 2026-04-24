import pool from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

async function getUserFromCookie() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  return verifyToken(token);
}

export async function GET() {
  try {
    const user = await getUserFromCookie();

    if (!user?.userId) return NextResponse.json([]);

    const [rows] = await pool.query(
      "SELECT * FROM finance_items WHERE user_id = ? ORDER BY id DESC",
      [user.userId],
    );

    return NextResponse.json(rows || []);
  } catch (error) {
    return NextResponse.json([]);
  }
}

export async function POST(req) {
  try {
    const user = await getUserFromCookie();

    if (!user?.userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { item_name, amount, type } = await req.json();
    await pool.query(
      "INSERT INTO finance_items (user_id, item_name, amount, type) VALUES (?, ?, ?, ?)",
      [user.userId, item_name, amount, type],
    );

    return NextResponse.json({ message: "OK" });
  } catch (error) {
    return NextResponse.json({ message: "Failed" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const user = await getUserFromCookie();

    if (!user?.userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id, item_name, amount, type } = await req.json();
    await pool.query(
      "UPDATE finance_items SET item_name = ?, amount = ?, type = ? WHERE id = ? AND user_id = ?",
      [item_name, amount, type, id, user.userId],
    );

    return NextResponse.json({ message: "Updated" });
  } catch (error) {
    return NextResponse.json({ message: "Failed" }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const user = await getUserFromCookie();

    if (!user?.userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await req.json();
    await pool.query("DELETE FROM finance_items WHERE id = ? AND user_id = ?", [
      id,
      user.userId,
    ]);

    return NextResponse.json({ message: "Deleted" });
  } catch (error) {
    return NextResponse.json({ message: "Failed" }, { status: 500 });
  }
}
