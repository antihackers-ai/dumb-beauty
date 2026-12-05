"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function SignInForm() {
  const [mode, setMode] = useState<"sign-in" | "create">("sign-in");
  const [message, setMessage] = useState<string | null>(null);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setMessage("Accounts are turned off in this sample store. Browse as a guest and check out anytime.");
  };

  return (
    <form className="auth-form" onSubmit={submit}>
      <div className="auth-tabs">
        <button type="button" className={mode === "sign-in" ? "selected" : ""} onClick={() => setMode("sign-in")}>
          Sign in
        </button>
        <button type="button" className={mode === "create" ? "selected" : ""} onClick={() => setMode("create")}>
          Create account
        </button>
      </div>
      <h1>{mode === "sign-in" ? "Welcome back" : "Join Dumb Perks"}</h1>
      <p className="muted">{mode === "sign-in" ? "Sign in for faster checkout and your points." : "Free to join. Earn points on every order."}</p>
      {mode === "create" && (
        <label>
          First name
          <input name="firstName" placeholder="Alex" />
        </label>
      )}
      <label>
        Email
        <input name="email" type="email" required placeholder="you@example.com" />
      </label>
      <label>
        Password
        <input name="password" type="password" required />
      </label>
      {message && <p className="notice">{message}</p>}
      <button type="submit" className="button button-dark button-block">
        {mode === "sign-in" ? "Sign in" : "Create account"}
      </button>
      <Link href="/help" className="small text-underline">
        Forgot password?
      </Link>
    </form>
  );
}
