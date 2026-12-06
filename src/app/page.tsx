"use client";

import { FormEvent, useEffect, useState } from "react";

type User = { id: number; name: string; email: string };
type Mode = "login" | "register";

export default function Home() {
  const [mode, setMode] = useState<Mode>("login");
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);

  async function loadSession() {
    try {
      const response = await fetch("/api/me");
      const data = await response.json();
      if (response.ok) setUser(data.user);
    } catch {
      // The login form remains available if the session check fails.
    } finally {
      setChecking(false);
    }
  }

  useEffect(() => { void loadSession(); }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(mode === "login" ? "/api/login" : "/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setMessage(data.error || "Something went wrong.");
      } else {
        setUser(data.user);
        setPassword("");
        setMessage(mode === "login" ? "Login successful." : "Account created successfully.");
      }
    } catch {
      setMessage("Could not reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    setLoading(true);
    await fetch("/api/logout", { method: "POST" });
    setUser(null);
    setName("");
    setEmail("");
    setPassword("");
    setMessage("You have logged out.");
    setMode("login");
    setLoading(false);
  }

  if (checking) {
    return <main className="flex min-h-screen items-center justify-center text-sm text-gray-500">Checking login status…</main>;
  }

  if (user) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 py-10">
        <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl text-green-700">✓</div>
          <p className="mb-2 text-sm font-medium text-green-700">Authentication successful</p>
          <h1 className="text-2xl font-bold">You are logged in!</h1>
          <p className="mt-2 text-sm text-gray-500">Your session is active.</p>
          <div className="mt-6 space-y-3 rounded-xl bg-gray-50 p-4 text-sm">
            <p><span className="text-gray-500">Name:</span> <strong>{user.name}</strong></p>
            <p><span className="text-gray-500">Email:</span> <strong>{user.email}</strong></p>
            <p><span className="text-gray-500">User ID:</span> <strong>{user.id}</strong></p>
          </div>
          <button onClick={handleLogout} disabled={loading} className="mt-6 w-full rounded-lg bg-black px-4 py-3 font-medium text-white hover:bg-gray-800 disabled:opacity-60">
            {loading ? "Logging out…" : "Logout"}
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-black text-xl font-bold text-white">L</div>
          <h1 className="text-3xl font-bold tracking-tight">Login Test</h1>
          <p className="mt-2 text-sm text-gray-500">A simple place to test authentication.</p>
        </div>

        <div className="mb-6 grid grid-cols-2 rounded-lg bg-gray-100 p-1">
          <button type="button" onClick={() => { setMode("login"); setMessage(""); }} className={`rounded-md py-2 text-sm font-medium ${mode === "login" ? "bg-white shadow-sm" : "text-gray-500"}`}>Login</button>
          <button type="button" onClick={() => { setMode("register"); setMessage(""); }} className={`rounded-md py-2 text-sm font-medium ${mode === "register" ? "bg-white shadow-sm" : "text-gray-500"}`}>Register</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <label className="block text-sm font-medium">Full name
              <input value={name} onChange={(e) => setName(e.target.value)} required minLength={2} maxLength={100} autoComplete="name" placeholder="Your name" className="mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-3 outline-none focus:border-black" />
            </label>
          )}
          <label className="block text-sm font-medium">Email address
            <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" maxLength={255} autoComplete="email" placeholder="you@example.com" className="mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-3 outline-none focus:border-black" />
          </label>
          <label className="block text-sm font-medium">Password
            <input value={password} onChange={(e) => setPassword(e.target.value)} required type="password" minLength={8} maxLength={72} autoComplete={mode === "login" ? "current-password" : "new-password"} placeholder="At least 8 characters" className="mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-3 outline-none focus:border-black" />
          </label>
          <button disabled={loading} className="w-full rounded-lg bg-black px-4 py-3 font-medium text-white hover:bg-gray-800 disabled:opacity-60">
            {loading ? "Please wait…" : mode === "login" ? "Login" : "Create account"}
          </button>
        </form>

        {message && <p role="status" className="mt-4 rounded-lg bg-gray-50 p-3 text-sm text-gray-700">{message}</p>}
        <p className="mt-6 text-center text-xs text-gray-400">Passwords are securely hashed before storage.</p>
      </section>
    </main>
  );
}
