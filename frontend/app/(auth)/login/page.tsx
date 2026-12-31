import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Welcome back" };

export default function Page() {
  return (
    <AuthShell art="neighbours" title="Welcome back" subtitle="Sign in to continue" tab="login">
      <LoginForm />
    </AuthShell>
  );
}
