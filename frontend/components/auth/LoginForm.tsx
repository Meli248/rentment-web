// Login form. Rules are in lib/dto/login.dto.ts.
"use client";
import "reflect-metadata";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { postJson } from "@/lib/api";
import { LoginDto } from "@/lib/dto/login.dto";
import { Field } from "./Field";
import { PasswordInput } from "./PasswordInput";

const resolver = classValidatorResolver(LoginDto);

export function LoginForm() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginDto>({ resolver });
  const [serverError, setServerError] = useState("");

  async function onSubmit(values: LoginDto) {
    alert("Ready to send to backend");
    setServerError("");
    try {
      await postJson("/users/login", values);
      router.push("/dashboard");
    } catch (error) {
      setServerError((error as Error).message);
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <Field label="Email or phone" error={errors.identifier?.message}>
        <input autoComplete="username" placeholder="you@example.com" {...register("identifier")} />
      </Field>
      <Field label="Password" error={errors.password?.message}>
        <PasswordInput autoComplete="current-password" placeholder="Your password" {...register("password")} />
      </Field>
      <Link href="/forget-password" className="a-link">Forgot password?</Link>
      {serverError && <p role="alert" style={{ color: "#b91c1c" }}>{serverError}</p>}
      <button type="submit" className="a-btn" disabled={isSubmitting}>Sign in</button>
    </form>
  );
}
