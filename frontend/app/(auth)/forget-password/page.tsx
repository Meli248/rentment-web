import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { ForgetPasswordForm } from "@/components/auth/ForgetPasswordForm";

export const metadata: Metadata = { title: "Forgot password?" };

export default function Page() {
  return (
    <AuthShell art="neighbours" title="Forgot password?" subtitle="Enter your email" >
      <ForgetPasswordForm />
    </AuthShell>
  );
}
