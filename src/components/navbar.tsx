"use client"
import * as React from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Moon, Sun, Menu, X, Link as LinkIcon } from "lucide-react"
import { Button } from "./ui/button"

export function Navbar() {
  const { setTheme, theme } = useTheme()
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${isScrolled ? 'bg-background/80 backdrop-blur-md border-border shadow-sm py-3' : 'bg-transparent border-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
              <LinkIcon className="w-4 h-4 text-primary-foreground transform -rotate-45" />
            </div>
            <span className="font-bold text-xl tracking-tight">URLST</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</Link>
            <Link href="/analytics" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Analytics</Link>
            <Link href="/developers" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Developers</Link>
            <Link href="/pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 cursor-pointer rounded-full hover:bg-accent transition-colors flex items-center justify-center"
                aria-label="Toggle theme"
              >
                <div className="relative flex items-center justify-center w-5 h-5">
                  <Sun className="h-4 w-4 absolute transition-all rotate-0 scale-100 dark:-rotate-90 dark:scale-0" />
                  <Moon className="h-4 w-4 absolute transition-all rotate-90 scale-0 dark:rotate-0 dark:scale-100" />
                </div>
              </button>
            )}
            <a href={`${process.env.NEXT_PUBLIC_APP_URL || 'https://app.urlst.in'}/login`} className="text-sm font-medium text-foreground hover:text-primary transition-colors">Sign in</a>
            <a href={`${process.env.NEXT_PUBLIC_APP_URL || 'https://app.urlst.in'}/login`}><Button className="cursor-pointer">Get Started Free</Button></a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-full hover:bg-accent transition-colors flex items-center justify-center"
              >
                <div className="relative flex items-center justify-center w-5 h-5">
                  <Sun className="h-4 w-4 absolute transition-all rotate-0 scale-100 dark:-rotate-90 dark:scale-0" />
                  <Moon className="h-4 w-4 absolute transition-all rotate-90 scale-0 dark:rotate-0 dark:scale-100" />
                </div>
              </button>
            )}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 -mr-2">
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border shadow-lg py-4 px-4 flex flex-col gap-4">
            <Link href="/features" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium">Features</Link>
            <Link href="/analytics" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium">Analytics</Link>
            <Link href="/developers" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium">Developers</Link>
            <Link href="/pricing" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium">Pricing</Link>
            <div className="h-px bg-border my-2"></div>
            <a href={`${process.env.NEXT_PUBLIC_APP_URL || 'https://app.urlst.in'}/login`} className="block py-2 text-sm font-medium">Sign in</a>
            <a href={`${process.env.NEXT_PUBLIC_APP_URL || 'https://app.urlst.in'}/login`} className="block w-full mt-2"><Button className="w-full">Get Started Free</Button></a>
          </div>
        )}
      </div>
    </nav>
  )
}
