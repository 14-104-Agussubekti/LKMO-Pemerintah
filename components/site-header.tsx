"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const nav = [
  { href: "/", label: "Beranda" },
  { href: "/about", label: "Profil Instansi" },
  { href: "/pengaduan", label: "Pengaduan" },
  { href: "/kontak", label: "Kontak" },
]

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="w-full border-b bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
        <Link href="/" className="flex items-center gap-3" aria-label="Kembali ke Beranda">
          <Image src="/placeholder-logo.png" alt="Logo Instansi" width={32} height={32} className="rounded" />
          <span className="font-semibold">Portal Layanan Publik</span>
        </Link>

        <nav aria-label="Navigasi utama">
          <ul className="flex items-center gap-4 md:gap-6">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "text-sm md:text-base hover:underline underline-offset-4",
                    pathname === item.href ? "font-semibold" : "font-normal",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login" aria-label="Masuk sebagai pengguna">
                  Login
                </Link>
              </Button>
            </li>
            <li>
              <Button size="sm" asChild>
                <Link href="/register" aria-label="Daftar sebagai pengguna baru">
                  Register
                </Link>
              </Button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
