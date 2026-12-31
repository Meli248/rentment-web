// Forgot password form. TODO: send the reset email from the backend.
"use client";
import "reflect-metadata";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { ForgetPasswordDto } from "@/lib/dto/forget-password.dto";
import { Field } from "./Field";

const resolver = classValidatorResolver(ForgetPasswordDto);

export function ForgetPasswordForm() {
  const [note, setNote] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm<ForgetPasswordDto>({ resolver });
  return (
    <form noValidate onSubmit={handleSubmit(() => setNote("Password reset is not connected yet."))}>
      <Field label="Email" error={errors.email?.message}>
        <input type="email" autoComplete="email" placeholder="you@example.com" {...register("email")} />
      </Field>
      <button type="submit" className="a-btn">Send reset link</button>
      <p role="status">{note}</p>
      <Link href="/login" className="a-link">Back to sign in</Link>
    </form>
  );
}

