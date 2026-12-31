// Login form. Rules are in lib/dto/login.dto.ts. TODO: call the backend.
"use client";
import "reflect-metadata";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "@/lib/dto/login.dto";
import { Field } from "./Field";
import { PasswordInput } from "./PasswordInput";

const resolver = classValidatorResolver(LoginDto);

export function LoginForm() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<LoginDto>({ resolver });
  return (
    <form noValidate onSubmit={handleSubmit(() => router.push("/dashboard"))}>
      <Field label="Email or phone" error={errors.identifier?.message}>
        <input autoComplete="username" placeholder="you@example.com" {...register("identifier")} />
      </Field>
      <Field label="Password" error={errors.password?.message}>
        <PasswordInput autoComplete="current-password" placeholder="Your password" {...register("password")} />
      </Field>
      <Link href="/forget-password" className="a-link">Forgot password?</Link>
      <button type="submit" className="a-btn">Sign in</button>
    </form>
  );
}

