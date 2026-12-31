"use client";

import "reflect-metadata";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "@/lib/dto/login.dto";

const resolver = classValidatorResolver(LoginDto);

export function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginDto>({ resolver });
  const onValid = () => alert("Ready to send to backend");

  return (
    <>
      <form noValidate onSubmit={handleSubmit(onValid)}>
        <div className="field">
          <label htmlFor="identifier">Email or phone</label>
          <input id="identifier" autoComplete="username" aria-invalid={!!errors.identifier} {...register("identifier")} />
          {errors.identifier && <p role="alert" className="error">{errors.identifier.message}</p>}
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" autoComplete="current-password" aria-invalid={!!errors.password} {...register("password")} />
          {errors.password && <p role="alert" className="error">{errors.password.message}</p>}
        </div>
        <Link href="/forget-password" className="auth-link forgot">Forgot password?</Link>
        <button type="submit" className="btn btn-primary">Login</button>
      </form>
      <button type="button" className="btn btn-google" onClick={() => alert("Google sign-in is not connected yet")}>Continue with Google</button>
    </>
  );
}