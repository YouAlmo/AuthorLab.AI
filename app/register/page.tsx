import Link from "next/link";
import { AuthForm } from "@/components/auth-form";

export default function RegisterPage() {
  return (
    <main className="container flex min-h-[70vh] items-center justify-center py-12">
      <AuthForm mode="register" footer={<span>Already have an account? <Link className="text-primary" href="/login">Log in</Link></span>} />
    </main>
  );
}
