import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Create your account" };

export default function Page() {
  return (
    <div className="auth-grid">
      <Image src="/register.png" width={695} height={535} alt="" className="auth-art" loading="eager" />
      <section>
        <h1>Create your account</h1>
        <p className="auth-sub">Rooms, flats &amp; roommates across Kathmandu.</p>
        <div className="auth-card">
          <nav className="auth-tabs">
            <Link href="/login">Login</Link>
            <Link href="/register" aria-current="page">Sign up</Link>
          </nav>
          <RegisterForm />
        </div>
      </section>
    </div>
  );
}