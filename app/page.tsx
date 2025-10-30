import Link from "next/link"
import Image from "next/image"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function HomePage() {
  return (
    <main className="min-h-dvh flex flex-col">
      <SiteHeader />

      <section className="mx-auto w-full max-w-6xl px-4 py-10 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="text-pretty text-3xl font-bold md:text-4xl">Pusat Pengaduan Warga & Profil Instansi</h1>
            <p className="mt-4 text-balance text-muted-foreground">
              Saluran resmi untuk menyampaikan pengaduan serta mengakses informasi dasar instansi. Pengaduan Anda akan
              diverifikasi dalam 2x24 jam.
            </p>
            <div className="mt-6 flex gap-3">
              <Button asChild>
                <Link href="/pengaduan" aria-label="Ajukan Pengaduan Anda Sekarang">
                  Ajukan Pengaduan Sekarang
                </Link>
              </Button>
              <Button variant="secondary" asChild>
                <Link href="/about">Pelajari Profil Instansi</Link>
              </Button>
            </div>
          </div>

          <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
            <Image
              src="/placeholder.jpg"
              alt="Ilustrasi layanan publik"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent className="p-5">
              <h3 className="font-semibold">Akses Mudah</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Sampaikan pengaduan tanpa hambatan, dari perangkat apa pun.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <h3 className="font-semibold">Transparan</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Dapatkan nomor tiket untuk pelacakan status pengaduan.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <h3 className="font-semibold">Responsif</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Verifikasi dalam 2x24 jam, tindak lanjut melalui kontak yang Anda berikan.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
