"use client";

import { useState, FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const data = new FormData(e.currentTarget);
    const email = data.get("email") as string;
    const password = data.get("password") as string;
    const name = data.get("name") as string | undefined;

    try {
      if (mode === "signup") {
        const res = await fetch("/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });

        if (!res.ok) {
          const err = await res.json();
          setError(err.error || "Registration failed");
          setLoading(false);
          return;
        }
      }

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password");
        setLoading(false);
        return;
      }

      router.push("/dashboard");
    } catch {
      setError("Something went wrong");
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center px-4 page-enter gap-6">
      <img src="/lmslogo.png" alt="LMS" className="h-32 w-32" />
      <div className="w-full max-w-sm glass glass-glow shadow-lg shadow-black/20 rounded-md p-8">
        <h1 className="text-3xl font-bold text-ink text-center mb-6">
          {mode === "signin" ? "Sign In" : "Sign Up"}
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >
          {mode === "signup" && (
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-body-strong mb-1">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className="w-full px-3 py-2 border border-hairline rounded-sm bg-white/5 backdrop-blur-md text-ink placeholder:text-mute focus:outline-none focus:ring-1 focus:ring-ink"
              />
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-body-strong mb-1">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
                className="w-full px-3 py-2 border border-hairline rounded-sm bg-white/5 backdrop-blur-md text-ink placeholder:text-mute focus:outline-none focus:ring-1 focus:ring-ink"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-body-strong mb-1">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
                className="w-full px-3 py-2 border border-hairline rounded-sm bg-white/5 backdrop-blur-md text-ink placeholder:text-mute focus:outline-none focus:ring-1 focus:ring-ink"
            />
          </div>

          {error && (
            <p className="text-body text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 px-4 bg-ink text-on-primary font-medium rounded-sm hover:opacity-90 disabled:opacity-60 transition-opacity"
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded-full border border-white/20 border-t-white/60 animate-[spin-slow_1s_linear_infinite]" />
                Loading...
              </span>
            ) : mode === "signin" ? "Sign In" : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-sm text-body mt-6">
          {mode === "signin" ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setError(null); }}
            className="text-ink hover:underline font-medium"
          >
            {mode === "signin" ? "Sign Up" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
  );
}
