"use client";

import "reflect-metadata";
import { useForm, useWatch } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "@/lib/dto/register.dto";
import { PasswordStrength } from "./PasswordStrength";

const resolver = classValidatorResolver(RegisterDto);

export function RegisterForm() {
  const { register, handleSubmit, control, formState: { errors } } = useForm<RegisterDto>({ resolver, defaultValues: { role: "tenant" } });
  const password = useWatch({ control, name: "password", defaultValue: "" });
  const onValid = () => alert("Ready to send to backend");

  return (
    <>
      <form noValidate onSubmit={handleSubmit(onValid)}>
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input id="name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
          {errors.name && <p role="alert" className="error">{errors.name.message}</p>}
        </div>
        <div className="field">
          <label htmlFor="identifier">Email or phone</label>
          <input id="identifier" autoComplete="username" aria-invalid={!!errors.identifier} {...register("identifier")} />
          {errors.identifier && <p role="alert" className="error">{errors.identifier.message}</p>}
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" autoComplete="new-password" aria-invalid={!!errors.password} {...register("password")} />
          {errors.password && <p role="alert" className="error">{errors.password.message}</p>}
        </div>
        <PasswordStrength password={password} />
        <div className="field">
          <label htmlFor="confirmPassword">Confirm password</label>
          <input id="confirmPassword" type="password" autoComplete="new-password" aria-invalid={!!errors.confirmPassword} {...register("confirmPassword")} />
          {errors.confirmPassword && <p role="alert" className="error">{errors.confirmPassword.message}</p>}
        </div>
        <fieldset className="field">
          <legend>I am a</legend>
          <div className="roles">
            <label><input type="radio" value="tenant" {...register("role")} />Tenant</label>
            <label><input type="radio" value="landlord" {...register("role")} />Owner</label>
          </div>
        </fieldset>
        <button type="submit" className="btn btn-primary">Create account</button>
      </form>
      <button type="button" className="btn btn-google" onClick={() => alert("Google sign-in is not connected yet")}>Continue with Google</button>
    </>
  );
}