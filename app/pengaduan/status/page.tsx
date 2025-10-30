import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ComplaintStatusForm } from "@/components/complaint-status-form"

export default function PengaduanStatusPage() {
  return (
    <main className="min-h-dvh flex flex-col">
      <SiteHeader />
      <section className="mx-auto w-full max-w-3xl px-4 py-10 md:py-14">
        <h1 className="text-2xl font-bold md:text-3xl">Status Pengaduan</h1>
        <p className="mt-2 text-muted-foreground">
          Masukkan nomor tiket Anda untuk melihat status, pembaruan, dan linimasa penanganan.
        </p>

        <div className="mt-8">
          <ComplaintStatusForm />
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
