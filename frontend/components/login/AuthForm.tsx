"use client";

import { useState, type FormEvent } from "react";

type Mode = "login" | "signup";

export function AuthForm() {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setEmailError(email.trim() ? null : "Enter an email");
    setPasswordError(password ? null : "Enter a password");
  }

  const submitLabel = mode === "login" ? "Log in" : "Create account";

  return (
    <form
      noValidate
      className="flex w-full max-w-sm flex-col gap-5"
      onSubmit={onSubmit}
    >
      <div className="flex gap-2" role="group" aria-label="Account mode">
        <button
          type="button"
          className={
            mode === "login"
              ? "surface-raised rounded-full px-4 py-2"
              : "surface-flush rounded-full px-4 py-2"
          }
          aria-pressed={mode === "login"}
          onClick={() => setMode("login")}
        >
          Log in
        </button>
        <button
          type="button"
          className={
            mode === "signup"
              ? "surface-raised rounded-full px-4 py-2"
              : "surface-flush rounded-full px-4 py-2"
          }
          aria-pressed={mode === "signup"}
          onClick={() => setMode("signup")}
        >
          Create account
        </button>
      </div>

      <label className="flex flex-col gap-2">
        <span>Email</span>
        <input
          className="surface-inset rounded-2xl px-4 py-3 outline-none"
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        {emailError ? <span>{emailError}</span> : null}
      </label>

      <label className="flex flex-col gap-2">
        <span>Password</span>
        <span className="surface-inset relative rounded-2xl">
          <input
            className="w-full bg-transparent px-4 py-3 outline-none"
            type={showPassword ? "text" : "password"}
            name="password"
            autoComplete={
              mode === "login" ? "current-password" : "new-password"
            }
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <button
            type="button"
            className="absolute top-1/2 right-3 -translate-y-1/2"
            onClick={() => setShowPassword((value) => !value)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </span>
        {passwordError ? <span>{passwordError}</span> : null}
      </label>

      <button className="surface-raised rounded-full px-6 py-3" type="submit">
        {submitLabel}
      </button>
    </form>
  );
}
