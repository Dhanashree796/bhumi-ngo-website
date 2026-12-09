"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { homepage } from "@/src/data/homepage";

const { contact, social } = homepage;

const NAVIGATION_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "CSR", href: "/partner/csr" },
];

const OTHER_LINKS = [
  { label: "Careers At Bhumi", href: "/join/careers" },
  { label: "Volunteer With Us", href: "/volunteer" },
  { label: "Corporates & Partnerships", href: "/partner/csr" },
  { label: "Terms of Service", href: "/about/terms-of-service#hero" },
  { label: "Privacy Policy", href: "/about/privacy-policy#hero" },
  { label: "Legal", href: "/about/legal#hero" },
  { label: "Frequently Asked Questions", href: "/about/faq#hero" },
  { label: "Bhumi Care", href: "/about/bhumi-care" },
];

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-black/10">
      {/* Main Footer Content */}
      <div className="px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Navigation */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-black mb-6">
                Navigation
              </h3>
              <nav className="space-y-3">
                {NAVIGATION_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block text-sm font-medium text-black hover:text-primary transition-colors no-underline px-2"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Other Links */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-black mb-6">
                Other Links
              </h3>
              <nav className="space-y-3">
                {OTHER_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block text-sm font-medium text-black hover:text-primary transition-colors no-underline px-2"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Social Connect */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-black mb-6">
                Social Connect
              </h3>
              <nav className="flex flex-wrap gap-4">
                {social.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm font-medium text-black hover:text-primary transition-colors no-underline px-2"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Contact us */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-black mb-6">
                Contact us
              </h3>
              <div className="space-y-4">
                {[
                  {
                    label: contact.phone,
                    href: contact.phoneHref,
                    icon: Phone,
                  },
                  {
                    label: contact.email,
                    href: contact.emailHref,
                    icon: Mail,
                  },
                  {
                    label: contact.address,
                    href: contact.addressHref,
                    icon: MapPin,
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3"
                  >
                    <item.icon size={16} className="text-muted mt-0.5 shrink-0" />
                    <div>
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="block text-sm font-medium text-black hover:text-primary transition-colors no-underline leading-relaxed px-2"
                      >
                        {item.label}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Divider */}
      <div className="border-t border-black/20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" />
    </footer>
  );
};
