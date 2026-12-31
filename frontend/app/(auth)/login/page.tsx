import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Welcome back" };

export default function Page() {
  return (
    <div className="auth-grid">
      <Image src="/login.png" width={605} height={495} alt="" className="auth-art" loading="eager" />
      <section>
        <h1>Welcome back</h1>
        <p className="auth-sub">Rooms, flats &amp; roommates across Kathmandu</p>
        <div className="auth-card">
          <nav className="auth-tabs">
            <Link href="/login" aria-current="page">Login</Link>
            <Link href="/register">Sign up</Link>
          </nav>
          <LoginForm />
        </div>
      </section>
    </div>
  );
}