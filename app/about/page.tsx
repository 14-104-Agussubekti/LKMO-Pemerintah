import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function AboutPage() {
  return (
    <main className="min-h-dvh flex flex-col">
      <SiteHeader />
      <section className="mx-auto w-full max-w-6xl px-4 py-10 md:py-14">
        <h1 className="text-2xl font-bold md:text-3xl">Profil Instansi</h1>

        <div className="mt-8 grid gap-8">
          <section>
            <h2 className="text-xl font-semibold">Sejarah Singkat</h2>
            <p className="mt-2 text-muted-foreground">
              [Nama Instansi] didirikan untuk meningkatkan kualitas layanan publik di bidang [bidang utama], dengan
              tujuan awal menyederhanakan akses dan memperkuat akuntabilitas.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Visi & Misi</h2>
            <ul className="mt-2 list-disc pl-6 text-muted-foreground">
              <li>Visi: [Tuliskan visi ringkas instansi].</li>
              <li>Misi: [Tuliskan misi 1-3 butir yang jelas dan terukur].</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Tugas Pokok & Fungsi</h2>
            <p className="mt-2 text-muted-foreground">
              Menyelenggarakan layanan publik, pengawasan, dan koordinasi program terkait [bidang], serta memastikan
              transparansi proses secara berkelanjutan.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Struktur Organisasi (Sederhana)</h2>
            <div className="mt-3 rounded-lg border p-4 text-sm text-muted-foreground">
              • Pimpinan Instansi
              <br />• Sekretariat
              <br />• Bidang A / Bidang B / Bidang C
            </div>
          </section>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
