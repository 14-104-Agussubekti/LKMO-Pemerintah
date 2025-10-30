import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const { name, email, password, role = "user" } = body || {}

    if (!name || !email || !password) {
      return NextResponse.json({ message: "Nama, email, dan kata sandi wajib diisi." }, { status: 400 })
    }
    if (!["user", "admin"].includes(role)) {
      return NextResponse.json({ message: "Peran tidak valid." }, { status: 400 })
    }
    if (typeof password !== "string" || password.length < (role === "admin" ? 8 : 6)) {
      return NextResponse.json({ message: "Kata sandi terlalu pendek." }, { status: 400 })
    }

    // Catatan: Ini hanya stub. Simpan ke DB saat integrasi tersedia.
    const userId = `fake-${role}-${Math.random().toString(36).slice(2, 10)}`
    return NextResponse.json({
      ok: true,
      role,
      userId,
      message: "Registrasi berhasil (stub, tanpa persistensi).",
    })
  } catch (err) {
    return NextResponse.json({ message: "Terjadi kesalahan." }, { status: 500 })
  }
}
