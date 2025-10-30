import type { Metadata } from "next"
import UserLoginForm from "@/components/auth/user-login-form"

export const metadata: Metadata = {
  title: "Masuk — Web Pemerintah",
  description: "Halaman masuk pengguna layanan publik.",
}

export default function Page() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center p-6">
      <UserLoginForm />
    </main>
  )
}
