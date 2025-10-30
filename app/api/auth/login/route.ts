import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const { email, password, role = "user" } = body || {}

    if (!email || !password) {
      return NextResponse.json({ message: "Email dan kata sandi wajib diisi." }, { status: 400 })
    }
    if (!["user", "admin"].includes(role)) {
      return NextResponse.json({ message: "Peran tidak valid." }, { status: 400 })
    }

    // Catatan: Ini hanya stub. Tambahkan validasi sebenarnya bila sudah ada DB/Auth.
    const token = `fake-${role}-token-${Math.random().toString(36).slice(2, 10)}`
    return NextResponse.json({
      ok: true,
      role,
      token,
      message: "Login berhasil (stub, tanpa persistensi).",
    })
  } catch (err) {
    return NextResponse.json({ message: "Terjadi kesalahan." }, { status: 500 })
  }
}
