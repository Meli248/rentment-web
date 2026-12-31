"use client";

import "reflect-metadata";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { ForgetPasswordDto } from "@/lib/dto/forget-password.dto";

const resolver = classValidatorResolver(ForgetPasswordDto);

export function ForgetPasswordForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<ForgetPasswordDto>({ resolver });
  const onValid = () => alert("Ready to send to backend");

  return (
    <>
      <form noValidate onSubmit={handleSubmit(onValid)}>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
          {errors.email && <p role="alert" className="error">{errors.email.message}</p>}
        </div>
        <button type="submit" className="btn btn-primary">Send reset link</button>
      </form>
      <Link href="/login" className="auth-link center">Back to login</Link>
    </>
  );
}