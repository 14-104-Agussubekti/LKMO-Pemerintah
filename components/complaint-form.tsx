"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type Payload = {
  type: string
  subject: string
  description: string
  anonymous: boolean
  reporterName?: string
  reporterContact?: string
  location?: string
  attachments?: { name: string; size: number; type: string }[]
}

export function ComplaintForm() {
  const router = useRouter()
  const [type, setType] = useState<string>("Infrastruktur")
  const [subject, setSubject] = useState("")
  const [description, setDescription] = useState("")
  const [anonymous, setAnonymous] = useState(false)
  const [reporterName, setReporterName] = useState("")
  const [reporterContact, setReporterContact] = useState("")
  const [location, setLocation] = useState("")
  const [files, setFiles] = useState<FileList | null>(null)
  const [verified, setVerified] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!verified) {
      setError("Mohon centang verifikasi 'Saya bukan robot'.")
      return
    }
    if (!subject.trim() || !description.trim()) {
      setError("Subjek dan deskripsi pengaduan wajib diisi.")
      return
    }
    if (!anonymous && !reporterContact.trim()) {
      setError("Kontak pelapor wajib diisi jika tidak anonim.")
      return
    }

    setSubmitting(true)
    try {
      const attachments = files
        ? Array.from(files)
            .slice(0, 3)
            .map((f) => ({ name: f.name, size: f.size, type: f.type }))
        : []

      const payload: Payload = {
        type,
        subject: subject.trim(),
        description: description.trim(),
        anonymous,
        reporterName: anonymous ? undefined : reporterName.trim() || undefined,
        reporterContact: anonymous ? undefined : reporterContact.trim() || undefined,
        location: location.trim() || undefined,
        attachments,
      }

      const res = await fetch("/api/pengaduan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error("Gagal mengirim pengaduan.")
      const data = (await res.json()) as { ticket: string }
      router.push(`/pengaduan/sukses/${encodeURIComponent(data.ticket)}`)
    } catch (err: any) {
      setError(err?.message || "Terjadi kesalahan tak terduga.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={onSubmit} className="grid gap-5">
          <div className="grid gap-2">
            <Label htmlFor="type">Tipe Pengaduan</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger id="type" aria-label="Pilih tipe pengaduan">
                <SelectValue placeholder="Pilih tipe" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Infrastruktur">Infrastruktur</SelectItem>
                <SelectItem value="Pelayanan Publik">Pelayanan Publik</SelectItem>
                <SelectItem value="Korupsi">Korupsi</SelectItem>
                <SelectItem value="Lingkungan">Lingkungan</SelectItem>
                <SelectItem value="Lainnya">Lainnya</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="subject">Subjek/Judul Pengaduan</Label>
            <Input
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Contoh: Jalan berlubang di Jl. Mawar"
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="description">Deskripsi Pengaduan</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan kronologi, dampak, dan detail kejadian."
              className="min-h-32"
              required
            />
          </div>

          <div className="grid gap-3">
            <div className="flex items-center gap-2">
              <Checkbox
                id="anonymous"
                checked={anonymous}
                onCheckedChange={(c) => setAnonymous(Boolean(c))}
                aria-checked={anonymous}
              />
              <Label htmlFor="anonymous">Kirim secara anonim</Label>
            </div>

            {!anonymous && (
              <div className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="reporterName">Nama Pelapor (opsional)</Label>
                  <Input
                    id="reporterName"
                    value={reporterName}
                    onChange={(e) => setReporterName(e.target.value)}
                    placeholder="Nama lengkap"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="reporterContact">Kontak Pelapor (Email/HP)</Label>
                  <Input
                    id="reporterContact"
                    value={reporterContact}
                    onChange={(e) => setReporterContact(e.target.value)}
                    placeholder="email@contoh.go.id / 08xxxxxxxxxx"
                    required
                  />
                </div>
              </div>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="location">Lokasi Kejadian</Label>
            <Input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Kota/Kecamatan/Alamat"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="attachments">Lampiran (opsional, maks 3 file)</Label>
            <Input
              id="attachments"
              type="file"
              multiple
              onChange={(e) => setFiles(e.target.files)}
              aria-describedby="attachment-help"
            />
            <p id="attachment-help" className="text-xs text-muted-foreground">
              Unggah foto/dokumen pendukung (jpg, png, pdf). File disertakan sebagai informasi saja pada MVP ini.
            </p>
          </div>

          <div className="grid gap-2 rounded-lg border p-4">
            <p className="text-sm">
              Panduan: Pengaduan akan diverifikasi dalam 2x24 jam. Anda akan menerima notifikasi status melalui kontak
              yang diberikan (jika tidak anonim).
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="verify"
              checked={verified}
              onCheckedChange={(c) => setVerified(Boolean(c))}
              aria-checked={verified}
            />
            <Label htmlFor="verify">Saya bukan robot</Label>
          </div>

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <Button type="submit" disabled={submitting}>
              {submitting ? "Mengirim..." : "Kirim Pengaduan"}
            </Button>
            <Button
              type="reset"
              variant="secondary"
              onClick={() => {
                setType("Infrastruktur")
                setSubject("")
                setDescription("")
                setAnonymous(false)
                setReporterName("")
                setReporterContact("")
                setLocation("")
                setFiles(null)
                setVerified(false)
                setError(null)
              }}
            >
              Reset
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
