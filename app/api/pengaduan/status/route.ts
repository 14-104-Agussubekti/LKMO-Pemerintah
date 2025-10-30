import { NextResponse } from "next/server"

function hashCode(str: string) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

const steps = ["Diterima", "Menunggu Verifikasi", "Diproses", "Selesai", "Ditolak"] as const

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const ticket = searchParams.get("ticket")

  if (!ticket) {
    return NextResponse.json({ error: "Parameter 'ticket' wajib diisi" }, { status: 400 })
  }

  const h = hashCode(ticket)
  // Tentukan status saat ini (kecuali kasus minor untuk "Ditolak")
  const idx = h % steps.length
  const status = steps[idx]

  // Buat timeline sederhana mundur dari sekarang
  const now = Date.now()
  const stageIndex =
    status === "Ditolak"
      ? Math.min(3, (h % 3) + 1) // biasanya penolakan terjadi setelah beberapa tahap awal
      : steps.indexOf(status)

  const timeline = Array.from({ length: stageIndex + 1 }).map((_, i) => {
    const step = steps[i]
    // Selisih waktu antar tahap 6—18 jam (pseudo-random)
    const jitterHours = 6 + (hashCode(ticket + ":" + i) % 12)
    const at = new Date(now - (stageIndex - i + 1) * jitterHours * 60 * 60 * 1000)
    return { step, at: at.toISOString() }
  })

  const updatedAt = timeline.length > 0 ? timeline[timeline.length - 1].at : new Date(now).toISOString()

  return NextResponse.json({
    ticket,
    status,
    updatedAt,
    timeline,
  })
}
