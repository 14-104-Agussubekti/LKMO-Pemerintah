"use client"

import type React from "react"

import { useState } from "react"
import useSWR from "swr"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

type ComplaintStatus = {
  ticket: string
  status: string
  updatedAt: string
  timeline: Array<{ step: string; at: string }>
}

const fetcher = async (url: string): Promise<ComplaintStatus> => {
  const res = await fetch(url)
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || "Gagal memuat status")
  }
  return res.json()
}

export function ComplaintStatusForm() {
  const [queryTicket, setQueryTicket] = useState("")
  const [ticket, setTicket] = useState<string | null>(null)

  const { data, error, isLoading } = useSWR(
    ticket ? `/api/pengaduan/status?ticket=${encodeURIComponent(ticket)}` : null,
    fetcher,
    { revalidateOnFocus: false },
  )

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!queryTicket.trim()) return
    setTicket(queryTicket.trim())
  }

  return (
    <Card className="border">
      <CardHeader>
        <CardTitle className="text-balance">Cek Status Pengaduan</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-[1fr_auto]">
          <div className="grid gap-2">
            <Label htmlFor="ticket">Nomor Tiket</Label>
            <Input
              id="ticket"
              placeholder="Contoh: PM-2025-ABC123"
              value={queryTicket}
              onChange={(e) => setQueryTicket(e.target.value)}
              aria-describedby="ticket-help"
            />
            <p id="ticket-help" className="text-sm text-muted-foreground">
              Masukkan nomor tiket yang Anda terima setelah mengirim pengaduan.
            </p>
          </div>
          <div className="flex items-end">
            <Button type="submit" className="w-full md:w-auto">
              Cek Status
            </Button>
          </div>
        </form>

        {isLoading && (
          <div className="rounded-md border p-4">
            <p className="text-sm text-muted-foreground">Memuat status...</p>
          </div>
        )}

        {error && (
          <div role="alert" className="rounded-md border p-4">
            <p className="font-medium">Tidak dapat memuat status</p>
            <p className="text-sm text-muted-foreground">{error.message}</p>
          </div>
        )}

        {data && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-md border p-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Tiket</p>
                <p className="font-medium">{data.ticket}</p>
              </div>
              <Badge
                className={
                  data.status === "Selesai"
                    ? "bg-green-600 text-white"
                    : data.status === "Ditolak"
                      ? "bg-red-600 text-white"
                      : "bg-blue-600 text-white"
                }
              >
                {data.status}
              </Badge>
            </div>

            <div className="rounded-md border">
              <div className="border-b p-4">
                <p className="text-sm text-muted-foreground">Pembaruan Terakhir</p>
                <p className="font-medium">{new Date(data.updatedAt).toLocaleString()}</p>
              </div>
              <div className="p-4">
                <p className="mb-3 font-medium">Linimasa</p>
                <ol className="space-y-3">
                  {data.timeline.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-1 h-2 w-2 rounded-full bg-foreground/70" aria-hidden />
                      <div>
                        <p className="font-medium">{item.step}</p>
                        <p className="text-sm text-muted-foreground">{new Date(item.at).toLocaleString()}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
