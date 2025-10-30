import { type NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}))
    // Basic validation (already handled on client, here as a safeguard)
    if (!body?.subject || !body?.description) {
      return NextResponse.json({ message: "Data tidak lengkap." }, { status: 400 })
    }

    // Generate ticket: PGD-YYYYMMDDHHMMSS-XXXX
    const now = new Date()
    const pad = (n: number) => n.toString().padStart(2, "0")
    const ts = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
    const ticket = `PGD-${ts}-${rand}`

    // In a real app, persist payload + ticket to DB and maybe send email/SMS.
    // Here, we just return the ticket.
    return NextResponse.json({ ticket })
  } catch (e) {
    return NextResponse.json({ message: "Terjadi kesalahan di server." }, { status: 500 })
  }
}
