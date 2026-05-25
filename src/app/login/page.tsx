"use client";

import { useState } from "react";

import { signIn } from "next-auth/react";

import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleLogin(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);

    const result = await signIn(
      "credentials",
      {
        email,
        password,
        redirect: false,
      }
    );

    setLoading(false);

    if (result?.ok) {
      router.push("/");
    } else {
      alert("Invalid credentials");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md rounded-3xl border bg-card p-8 shadow-sm"
      >
        <h1 className="mb-6 text-4xl font-bold">
          Login
        </h1>

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full rounded-xl border p-4 outline-none focus:ring-2"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full rounded-xl border p-4 outline-none focus:ring-2"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-black py-4 font-semibold text-white transition hover:opacity-90"
          >
            {loading
              ? "Logging in..."
              : "Login"}
          </button>
        </div>
      </form>
    </main>
  );
}