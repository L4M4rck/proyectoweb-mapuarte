"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Proyectos", href: "/#proyectos" },
    { name: "Servicios", href: "/#servicios" },
    { name: "About", href: "/#about" },
    { name: "Courses", href: "/courses" },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* Top Bar - Always visible */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-[60] flex items-center justify-between px-6 py-5 sm:px-10 transition-colors duration-300 ${
          isOpen ? "bg-transparent" : "bg-transparent mix-blend-difference"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className={`text-xl sm:text-2xl font-bold tracking-tighter hover:opacity-70 transition-opacity whitespace-nowrap ${
            isOpen ? "text-foreground" : "text-white"
          }`}
        >
          MAPUARTE
        </Link>

        {/* Menu Toggle Button */}
        <button
          onClick={toggleMenu}
          className={`relative w-10 h-10 flex items-center justify-center cursor-pointer z-[70] ${
            isOpen ? "text-foreground" : "text-white"
          }`}
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        >
          <div className="relative w-6 h-5 flex flex-col justify-center items-center">
            {/* Top line */}
            <span
              className={`absolute w-6 h-[1.5px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen
                  ? "rotate-45 top-1/2 -translate-y-1/2 bg-foreground"
                  : "rotate-0 top-0 bg-current"
              }`}
            />
            {/* Bottom line */}
            <span
              className={`absolute w-6 h-[1.5px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen
                  ? "-rotate-45 top-1/2 -translate-y-1/2 bg-foreground"
                  : "rotate-0 bottom-0 bg-current"
              }`}
            />
          </div>
        </button>
      </motion.nav>

      {/* Fullscreen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 2rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3rem) 2rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 2rem)" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[55] bg-background flex flex-col"
          >
            {/* Decorative dot */}
            <div className="absolute top-6 right-24 sm:right-28">
              <div className="w-4 h-4 rounded-full bg-foreground" />
            </div>

            {/* Center Navigation Links */}
            <div className="flex-1 flex items-center justify-center">
              <nav className="flex flex-col items-center gap-2 sm:gap-3">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.15 + index * 0.08,
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className={`text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight hover:opacity-40 transition-opacity duration-300 ${
                        pathname === link.href
                          ? "opacity-100"
                          : "opacity-80"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </div>

            {/* Bottom Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-6 sm:px-10 pb-8 gap-4"
            >
              {/* Contact */}
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-foreground" />
                <a
                  href="mailto:hello@mapuarte.com"
                  className="text-sm font-medium underline underline-offset-4 hover:opacity-60 transition-opacity"
                >
                  hello@mapuarte.com
                </a>
              </div>

              {/* Legal links */}
              <div className="flex items-center gap-6 text-xs opacity-50 font-medium">
                <span>© {new Date().getFullYear()} Mapuarte Agency</span>
                <a href="#" className="hover:opacity-100 transition-opacity">
                  Privacy Policy
                </a>
                <a href="#" className="hover:opacity-100 transition-opacity">
                  Terms
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
