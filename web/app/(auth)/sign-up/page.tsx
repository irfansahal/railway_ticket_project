"use client"

import { useState, type FormEvent } from "react"
import { TrainFront } from "lucide-react"
import { authClient } from "@/lib/auth-client"
 
const roles = [
  { value: "admin", label: "Admin" },
  { value: "manager", label: "Manager" },
  { value: "passenger", label: "Passenger" },
]

const labelClass = "block text-xs font-medium text-rail-navy"
const inputClass =
  "mt-1.5 w-full rounded-full border border-transparent bg-rail-gray px-5 py-3 text-sm text-rail-navy outline-none transition placeholder:text-rail-text/50 focus:border-rail-orange focus:bg-white"

export default function SignUpPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [role, setRole] = useState("passenger")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    console.log("Sign up form values:")
    console.log({ name, email, password, confirmPassword, role });

    const { data , error } = await authClient.signUp.email({
      email, // user email address
        password, // user password -> min 8 characters by default
        name,
         role : role ?? "passenger"
    })
    console.log(data,">>>>>>")
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-rail-gray p-4">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-rail-navy/10 md:grid-cols-2">
        {/* Form side */}
        <section className="p-8 sm:p-10">
          <h1 className="text-center text-3xl font-bold text-rail-navy">
            Sign Up
          </h1>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
            <div>
              <label htmlFor="name" className={labelClass}>
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
                E-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="password" className={labelClass}>
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className={labelClass}>
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="role" className={labelClass}>
                Role
              </label>
              <select
                id="role"
                name="role"
                value={role}
                onChange={(event) => setRole(event.target.value)}
                className={inputClass}
              >
                {roles.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="mt-4 w-full rounded-full bg-linear-to-r from-orange-400 to-orange-600 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:brightness-105"
            >
              Create Account
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-rail-text">
            Already have an account?{" "}
            <a href="/login" className="font-medium text-rail-orange">
              Login here
            </a>
          </p>
        </section>

        {/* Welcome side */}
        <aside className="relative flex flex-col items-center justify-center gap-5 bg-linear-to-br from-orange-400 via-orange-500 to-orange-600 p-10 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
            <TrainFront className="h-7 w-7 text-white" aria-hidden="true" />
          </span>

          <h2 className="text-4xl font-bold text-white">Welcome!</h2>

          <p className="max-w-xs text-sm leading-relaxed text-white/90">
            Book train tickets in seconds, track your journeys, and manage
            everything from one simple dashboard.
          </p>
        </aside>
      </div>
    </main>
  )
}
