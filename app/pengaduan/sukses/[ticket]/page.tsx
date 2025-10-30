import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"

export default function SuccessPage({ params }: { params: { ticket: string } }) {
  const { ticket } = params
  return (
    <main className="min-h-dvh flex flex-col">
      <SiteHeader />
      <section className="mx-auto w-full max-w-3xl px-4 py-10 md:py-14">
        <h1 className="text-2xl font-bold md:text-3xl">Pengaduan Terkirim</h1>
        <p className="mt-2 text-muted-foreground">
          Terima kasih, pengaduan Anda telah kami terima. Simpan nomor tiket berikut untuk pelacakan status.
        </p>

        <div className="mt-6 rounded-lg border p-6">
          <p className="text-sm">Nomor Tiket</p>
          <p className="mt-1 text-xl font-semibold" aria-live="polite">
            {ticket}
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Verifikasi akan dilakukan dalam 2x24 jam. Jika Anda menyertakan kontak, kami akan mengirim pembaruan status.
          </p>

          <div className="mt-6 flex gap-3">
            <Button asChild>
              <Link href="/pengaduan">Kirim Pengaduan Lain</Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link href="/">Kembali ke Beranda</Link>
            </Button>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
