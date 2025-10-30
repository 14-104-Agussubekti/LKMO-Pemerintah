import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function KontakPage() {
  return (
    <main className="min-h-dvh flex flex-col">
      <SiteHeader />
      <section className="mx-auto w-full max-w-6xl px-4 py-10 md:py-14">
        <h1 className="text-2xl font-bold md:text-3xl">Kontak</h1>

        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <div className="grid gap-3">
            <div>
              <h2 className="text-base font-semibold">Alamat</h2>
              <p className="text-sm text-muted-foreground">Jl. Contoh No. 123, Kota, Provinsi</p>
            </div>
            <div>
              <h2 className="text-base font-semibold">Telepon/WhatsApp</h2>
              <p className="text-sm text-muted-foreground">(021) 000000 / 08xxxxxxxxxx</p>
            </div>
            <div>
              <h2 className="text-base font-semibold">Email</h2>
              <p className="text-sm text-muted-foreground">info@instansi.go.id</p>
            </div>
            <div>
              <h2 className="text-base font-semibold">Jam Operasional</h2>
              <p className="text-sm text-muted-foreground">Senin - Jumat, 08.00 - 16.00</p>
            </div>
          </div>

          <div className="rounded-lg border">
            <iframe
              title="Lokasi Instansi pada Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3958.7427999999997!2d112.75000000000001!3d-7.250000000000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sKantor%20Instansi!5e0!3m2!1sid!2sid!4v1700000000000"
              width="100%"
              height="320"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              aria-label="Peta lokasi instansi"
            />
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
