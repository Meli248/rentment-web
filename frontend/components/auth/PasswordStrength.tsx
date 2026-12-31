import { passwordScore } from "@/lib/password-strength";

export function PasswordStrength({ password }: { password: string }) {
  if (!password) return null;
  const score = passwordScore(password);
  return <meter min={0} max={4} low={2} high={3} optimum={4} value={score} aria-label="Password strength" />;
}