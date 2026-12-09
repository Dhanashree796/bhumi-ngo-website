"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X, Mail, Phone, MapPin, ArrowRight, ExternalLink } from "lucide-react";
import { cn } from "@/lib/design-tokens";
import Image from "next/image";

const NAV_LINKS = [
  { label: "About us", href: "/about" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Clubs", href: "/clubs" },
  { label: "WSTP", href: "/programmes/wstp" },
  { label: "Partner", href: "/partner/csr" },
  { label: "Careers", href: "/join/careers" },
  { label: "Blogs", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

const SECONDARY_LINKS = [
  { label: "Careers At Bhumi", href: "/join/careers" },
  { label: "Volunteer With Us", href: "/volunteer" },
  { label: "Corporates & Partnerships", href: "/partner/csr" },
  { label: "Terms of Service", href: "/about/terms-of-service#hero" },
  { label: "Privacy Policy", href: "/about/privacy-policy#hero" },
  { label: "Legal", href: "/about/legal#hero" },
  { label: "Frequently Asked Questions", href: "/about/faq#hero" },
  { label: "Bhumi Care", href: "/about/bhumi-care" },
];

const SOCIAL_LINKS = [
  { label: "Linkedin", href: "https://in.linkedin.com/company/bhumiorg", icon: "linkedin" },
  { label: "Instagram", href: "https://www.instagram.com/bhumiorg/?hl=en", icon: "instagram" },
  { label: "Facebook", href: "https://www.facebook.com/Bhumi.Org/", icon: "facebook" },
];

type NavbarProps = Record<string, never>;

export const Navbar = ({}: NavbarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 w-full bg-white/95 backdrop-blur-md transition-colors",
          isScrolled ? "shadow-sm border-b border-black/5" : "",
        )}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 block">
            <Image
              src="/placeholder-logo.svg"
              alt="Bhumi Logo"
              width={108}
              height={56}
              priority
              className="w-24 h-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 ml-auto">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-black hover:text-primary transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/donate"
              className="px-6 py-2.5 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary/90 transition-colors whitespace-nowrap"
            >
              DONATE NOW
            </Link>
            <Link
              href="https://go.bhumi.ngo/Website-newsletter-sub"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-black hover:text-primary transition-colors whitespace-nowrap"
            >
              Sign-up
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 text-black hover:text-primary transition-colors"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            onClick={toggleMobileMenu}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed top-0 right-0 z-50 h-full w-full md:w-80 bg-white shadow-2xl md:hidden flex flex-col"
          >
            <div className="p-6 border-b border-black/10 flex items-center justify-between">
              <Link href="/" className="flex-shrink-0">
                <Image
                  src="/placeholder-logo.svg"
                  alt="Bhumi Logo"
                  width={76}
                  height={56}
                  priority
                  className="w-[14rem] h-auto"
                />
              </Link>
              <button
                onClick={toggleMobileMenu}
                className="p-2 text-black hover:text-primary transition-colors"
                aria-label="Close mobile menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="mb-8">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-primary mb-6">
                  Navigation
                </h2>
                <nav>
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={toggleMobileMenu}
                      className="flex items-center justify-between px-3 py-3 text-base font-medium text-black rounded-lg hover:bg-black/5 transition-colors whitespace-nowrap"
                    >
                      {link.label}
                      <ArrowRight size={14} className="text-muted ml-2" />
                    </Link>
                  ))}
                  <Link
                    href="/donate"
                    className="mt-4 flex items-center justify-center px-6 py-3 bg-primary text-white rounded-xl text-base font-medium hover:bg-primary/90 transition-colors"
                  >
                    DONATE NOW
                  </Link>
                  <Link
                    href="https://go.bhumi.ngo/Website-newsletter-sub"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={toggleMobileMenu}
                    className="mt-3 flex items-center justify-center px-6 py-3 text-base font-medium text-black hover:bg-black/5 rounded-xl transition-colors"
                  >
                    Sign-up <ExternalLink size={14} className="ml-2" />
                  </Link>
                </nav>
              </div>

              <div className="mb-8">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-primary mb-6">
                  Other Links
                </h2>
                <nav className="space-y-2">
                  {SECONDARY_LINKS.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={toggleMobileMenu}
                      className="px-3 py-2 text-sm font-medium text-black rounded-lg hover:bg-black/5 transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="mb-8">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-primary mb-6">
                  Social Connect
                </h2>
                <nav className="flex gap-4">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 text-sm font-medium text-black rounded-lg hover:bg-black/5 transition-colors flex items-center gap-2"
                    >
                      {social.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-primary mb-6">
                  Contact us
                </h2>
                <div className="space-y-2 px-3 py-2 text-sm font-medium text-black rounded-lg hover:bg-black/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <Phone size={16} className="text-muted" />
                    <a href="tel:+918754413255" className="no-underline">
                      (+91) 87544-13255
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail size={16} className="text-muted" />
                    <a href="mailto:contact@bhumi.ngo" className="no-underline">
                      [email protected]
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin size={16} className="text-muted" />
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Bhumi+3%2F2+Karpaga+Vinayagar+Koil+Street+Alandur+Chennai+600016"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="no-underline"
                    >
                      3/2, Karpaga Vinayagar Koil Street, Alandur, Chennai – 600016, India
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
