export function SiteFooter() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <h3 className="text-base font-semibold">[Nama Instansi]</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Melayani publik dengan transparan, responsif, dan akuntabel.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Kontak</h4>
            <ul className="mt-2 text-sm text-muted-foreground">
              <li>Alamat: Jl. Contoh No. 123, Kota</li>
              <li>Telepon: (021) 000000</li>
              <li>Email: info@instansi.go.id</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Jam Operasional</h4>
            <p className="mt-2 text-sm text-muted-foreground">Senin - Jumat, 08.00 - 16.00</p>
          </div>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} [Nama Instansi]. Semua hak dilindungi.
        </p>
      </div>
    </footer>
  )
}
