import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ComplaintForm } from "@/components/complaint-form"

export default function PengaduanPage() {
  return (
    <main className="min-h-dvh flex flex-col">
      <SiteHeader />
      <section className="mx-auto w-full max-w-3xl px-4 py-10 md:py-14">
        <h1 className="text-2xl font-bold md:text-3xl">Pengaduan Masyarakat</h1>
        <p className="mt-2 text-muted-foreground">
          Sampaikan pengaduan Anda dengan jelas dan sertakan bukti pendukung bila ada.
        </p>

        <div className="mt-8">
          <ComplaintForm />
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
