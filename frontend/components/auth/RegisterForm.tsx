// Signup form. Rules are in lib/dto/register.dto.ts. TODO: call the backend.
"use client";
import "reflect-metadata";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "@/lib/dto/register.dto";
import { passwordScore } from "@/lib/password-strength";
import { Field } from "./Field";
import { PasswordInput } from "./PasswordInput";

const resolver = classValidatorResolver(RegisterDto);

export function RegisterForm() {
  const router = useRouter();
  const { register, handleSubmit, control, formState: { errors } } = useForm<RegisterDto>({ resolver, defaultValues: { role: "tenant" } });
  const score = passwordScore(useWatch({ control, name: "password", defaultValue: "" }));
  return (
    <form noValidate onSubmit={handleSubmit(() => router.push("/dashboard"))}>
      <div className="a-roles">
        <label><input type="radio" value="tenant" {...register("role")} /><b>Tenant</b>I need a place</label>
        <label><input type="radio" value="landlord" {...register("role")} /><b>Owner</b>I have a place</label>
      </div>
      <Field label="Full name" error={errors.name?.message}>
        <input autoComplete="name" placeholder="Your name" {...register("name")} />
      </Field>
      <Field label="Email or phone" error={errors.identifier?.message}>
        <input autoComplete="username" placeholder="you@example.com" {...register("identifier")} />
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
      <button type="submit" className="a-btn">Create account</button>
    </form>
  );
}

