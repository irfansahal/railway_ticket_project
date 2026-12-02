"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, TrainFront, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/find-trains", label: "Find Trains" },
  { href: "/my-bookings", label: "My Bookings" },
]

function NavLink({
  href,
  label,
  isActive,
  className,
  onClick,
}: {
  href: string
  label: string
  isActive: boolean
  className?: string
  onClick?: () => void
}) {
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      onClick={onClick}
      className={cn(
        "rounded-md px-3 py-2 text-sm font-medium text-rail-text transition-colors hover:bg-rail-gray hover:text-rail-navy",
        isActive && "bg-rail-gray text-rail-navy",
        className
      )}
    >
      {label}
    </Link>
  )
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-rail-navy/10 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          onClick={closeMenu}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-rail-navy">
            <TrainFront
              className="h-5 w-5 text-rail-orange"
              aria-hidden="true"
            />
          </span>
          <span className="text-base font-semibold tracking-tight text-rail-navy">
            Railway Express
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              label={link.label}
              isActive={pathname === link.href}
            />
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="outline" className="px-4 text-rail-navy">
            Login
          </Button>
          <Link href="/sign-up">
          <Button className="bg-rail-orange px-4 font-semibold text-rail-navy hover:brightness-95">
            Sign Up
          </Button>
          </Link>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {isOpen && (
        <div
          id="mobile-menu"
          className="border-t border-rail-navy/10 bg-white md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 py-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                isActive={pathname === link.href}
                className="px-3 py-2.5"
                onClick={closeMenu}
              />
            ))}
            <div className="mt-2 flex gap-2 border-t border-rail-gray pt-3">
              <Button
                variant="outline"
                className="flex-1 text-rail-navy"
                onClick={closeMenu}
              >
                Login
              </Button>
              <Button
                className="flex-1 bg-rail-orange font-semibold text-rail-navy hover:brightness-95"
                onClick={closeMenu}
              >
                Sign Up
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
