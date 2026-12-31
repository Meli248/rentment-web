// Signup form. Rules are in lib/dto/register.dto.ts.
"use client";
import "reflect-metadata";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "@/lib/dto/register.dto";
import { postJson } from "@/lib/api";
import { passwordScore } from "@/lib/password-strength";
import { Field } from "./Field";
import { PasswordInput } from "./PasswordInput";

const resolver = classValidatorResolver(RegisterDto);

export function RegisterForm() {
  const router = useRouter();
  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm<RegisterDto>({ resolver });
  const score = passwordScore(useWatch({ control, name: "password", defaultValue: "" }));
  const [serverError, setServerError] = useState("");

  async function onSubmit({ confirmPassword, ...user }: RegisterDto) {
    alert("Ready to send to backend");
    setServerError("");
    try {
      await postJson("/users/register", user);
      router.push("/dashboard");
    } catch (error) {
      setServerError((error as Error).message);
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <Field label="Full name" error={errors.name?.message}>
        <input autoComplete="name" placeholder="Your name" {...register("name")} />
      </Field>
      <div className="a-two">
        <Field label="Email" error={errors.email?.message}>
          <input type="email" autoComplete="email" placeholder="you@example.com" {...register("email")} />
        </Field>
        <Field label="Phone number" error={errors.phoneNumber?.message}>
          <input type="tel" autoComplete="tel" placeholder="10 digits" {...register("phoneNumber")} />
        </Field>
      </div>
      <Field label="Preferred location" error={errors.preferredLocation?.message}>
        <input placeholder="Area you want" {...register("preferredLocation")} />
      </Field>
      <div className="a-two">
        <Field label="Password" error={errors.password?.message}>
          <PasswordInput autoComplete="new-password" placeholder="8+ characters" {...register("password")} />
        </Field>
        <Field label="Confirm password" error={errors.confirmPassword?.message}>
          <PasswordInput autoComplete="new-password" placeholder="Repeat it" {...register("confirmPassword")} />
        </Field>
      </div>
      <div className="a-meter" aria-label={`Password strength ${score} of 4`}>
        {[1, 2, 3, 4].map((n) => <i key={n} className={n <= score ? "on" : ""} />)}
      </div>
      {serverError && <p role="alert" style={{ color: "#b91c1c" }}>{serverError}</p>}
      <button type="submit" className="a-btn" disabled={isSubmitting}>Create account</button>
    </form>
  );
}
