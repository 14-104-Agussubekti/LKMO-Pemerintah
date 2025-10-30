import type { Metadata } from "next"
import UserRegisterForm from "@/components/auth/user-register-form"

export const metadata: Metadata = {
  title: "Daftar — Web Pemerintah",
  description: "Halaman pendaftaran pengguna layanan publik.",
}

export default function Page() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center p-6">
      <UserRegisterForm />
    </main>
  )
}
