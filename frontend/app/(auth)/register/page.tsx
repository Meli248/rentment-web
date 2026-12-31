import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Create your account" };

export default function Page() {
  return (
    <AuthShell art="sofa" title="Create your account" subtitle="It takes a minute" tab="register">
      <RegisterForm />
    </AuthShell>
  );
}
