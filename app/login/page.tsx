import Link from "next/link";
import { AuthForm } from "@/components/auth-form";

export default function LoginPage() {
  return (
    <main className="container flex min-h-[70vh] items-center justify-center py-12">
      <AuthForm mode="login" footer={<span>New here? <Link className="text-primary" href="/register">Create an account</Link></span>} />
    </main>
  );
}
