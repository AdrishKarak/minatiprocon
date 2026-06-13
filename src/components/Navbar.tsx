import * as React from "react"
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom"
import { Menu, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [isOpen, setIsOpen] = React.useState(false)

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    e.preventDefault()
    setIsOpen(false)
    if (location.pathname !== "/") {
      navigate("/")
      // Wait for navigation to complete before scrolling
      setTimeout(() => {
        const contactSection = document.getElementById("contact")
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: "smooth" })
        }
      }, 100)
    } else {
      const contactSection = document.getElementById("contact")
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "What We Do", path: "/what-we-do" },
  ]

  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/5 glassmorphism backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <img src="/logo.png" alt="Minati Procon Logo" className="h-9 w-auto object-contain transition-transform group-hover:scale-105" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-secondary ${
                  isActive ? "text-secondary font-semibold" : "text-muted-foreground"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <a
            href="#contact"
            onClick={handleContactClick}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-secondary"
          >
            Contact
          </a>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Button
            onClick={(e) => handleContactClick(e as any)}
            className="group relative overflow-hidden bg-primary px-5 hover:bg-primary/90 text-white transition-all duration-300 cursor-pointer"
          >
            <span className="flex items-center gap-1.5">
              Let's Talk
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Button>
        </div>

        {/* Mobile Nav Trigger */}
        <div className="flex md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon-sm" className="text-foreground hover:bg-black/5">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              }
            />
            <SheetContent side="right" className="w-[300px] border-l border-black/5 bg-background p-6">
              <SheetHeader className="border-b border-black/5 pb-4">
                <SheetTitle className="flex items-center gap-2">
                  <img src="/logo.png" alt="Minati Procon Logo" className="h-6 w-auto object-contain" />
                  <span className="text-lg font-bold text-foreground">Minati Procon</span>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-6 pt-8">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `text-base font-medium transition-colors hover:text-secondary ${
                        isActive ? "text-secondary font-semibold" : "text-muted-foreground"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
                <a
                  href="#contact"
                  onClick={handleContactClick}
                  className="text-base font-medium text-muted-foreground transition-colors hover:text-secondary"
                >
                  Contact
                </a>
                <Button
                  onClick={(e) => handleContactClick(e as any)}
                  className="mt-4 w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white"
                >
                  Let's Talk
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
