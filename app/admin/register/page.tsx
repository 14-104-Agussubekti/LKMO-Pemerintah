import type { Metadata } from "next"
import AdminRegisterForm from "@/components/auth/admin-register-form"

export const metadata: Metadata = {
  title: "Daftar Admin — Web Pemerintah",
  description: "Halaman pendaftaran petugas/administrator.",
}

export default function Page() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center p-6">
      <AdminRegisterForm />
    </main>
  )
}
