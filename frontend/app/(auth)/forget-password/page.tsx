import type { Metadata } from "next";
import Image from "next/image";
import { ForgetPasswordForm } from "@/components/auth/ForgetPasswordForm";

export const metadata: Metadata = { title: "Forgot password?" };

export default function Page() {
  return (
    <div className="auth-grid">
      <Image src="/login.png" width={605} height={495} alt="" className="auth-art" loading="eager" />
      <section>
        <h1>Forgot password?</h1>
        <p className="auth-sub">Enter your email and we will send you a reset link.</p>
        <div className="auth-card">
          <ForgetPasswordForm />
        </div>
      </section>
    </div>
  );
}