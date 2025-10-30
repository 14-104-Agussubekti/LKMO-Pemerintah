import type { Metadata } from "next"
import AdminLoginForm from "@/components/auth/admin-login-form"

export const metadata: Metadata = {
  title: "Masuk Admin — Web Pemerintah",
  description: "Halaman masuk untuk petugas/administrator.",
}

export default function Page() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center p-6">
      <AdminLoginForm />
    </main>
  )
}
