"use client";

import { useActionState, useState } from "react";
import { signInAction, signUpAction } from "@/app/actions";
import { useLocaleContext } from "@/app/sign-in/locale-context";

export default function AuthForm() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const t = useLocaleContext();
  const action = mode === "signin" ? signInAction : signUpAction;
  const [error, formAction, pending] = useActionState(action, null);

  return (
    <div className="mx-auto max-w-md space-y-6 rounded-xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        {mode === "signin" ? t.auth.signInTitle : t.auth.signUpTitle}
      </h1>

      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-inset ring-red-600/20 dark:bg-red-950 dark:text-red-300 dark:ring-red-500/30">
          {error === "invalid" && t.auth.invalid}
          {error === "emailTaken" && t.auth.emailTaken}
          {error === "weakPassword" && t.auth.weakPassword}
          {error === "required" && t.auth.required}
        </p>
      )}

      <form action={formAction} className="space-y-4">
        {mode === "signup" && (
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              {t.auth.name}
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
        )}
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {t.auth.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          />
        </div>
        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {t.auth.password}
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={mode === "signup" ? 8 : undefined}
            autoComplete={mode === "signin" ? "current-password" : "new-password"}
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          />
        </div>
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-60"
        >
          {mode === "signin" ? t.auth.signIn : t.auth.signUp}
        </button>
      </form>

      <button
        type="button"
        onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
        className="w-full text-center text-sm text-emerald-700 hover:underline dark:text-emerald-400"
      >
        {mode === "signin" ? t.auth.needAccount : t.auth.haveAccount}
      </button>

      {mode === "signin" && (
        <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">{t.auth.demoHint}</p>
      )}
    </div>
  );
}
