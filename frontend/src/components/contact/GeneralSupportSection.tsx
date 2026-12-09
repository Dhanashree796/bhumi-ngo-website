"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import Image from "next/image";

export function GeneralSupportSection() {
  const cards = [
    { icon: Mail, heading: "Our Mail", text: "contact@bhumi.ngo", href: "mailto:contact@bhumi.ngo" },
    { icon: Phone, heading: "Our Contact", text: "87544-13255", href: "tel:+918754413255" },
    { icon: MapPin, heading: "Our Address", text: "3/2, Karpaga Vinayagar Koil Street, Alandur, Chennai – 600016, India", href: "https://maps.google.com" },
  ];

  return (
    <Section background="white" padding="lg">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-center text-5xl md:text-7xl font-heading font-semibold mb-12">
          <span className="text-[#F39A16]">General</span> <span className="text-[#454545]">Support</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <Image src="/images/contact/volunteers.jpg" alt="volunteers" width={600} height={360} className="rounded-2xl w-full h-auto mb-6" />
            <div className="space-y-4">
              {cards.map((c) => {
                const Icon = c.icon;
                return (
                  <div key={c.heading} className="bg-white border border-[#E9ECEB] rounded-[24px] p-5 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#F39A16] flex items-center justify-center text-white">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-[#171717]">{c.heading}</p>
                      <Link href={c.href} className="text-[#555555] text-sm">{c.text}</Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="border border-[#E9ECEB] rounded-[24px] p-8">
            <h3 className="text-3xl font-serif italic text-[#171717] mb-6">Ready To Bring The Change? Let's get to work.</h3>
            <Image src="/images/contact/girl.jpg" alt="girl" width={500} height={300} className="rounded-2xl w-full h-auto mb-6" />
            <button className="bg-[#F39A16] text-white px-6 py-3 rounded-full flex items-center gap-2">
              Contact Us Now <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
      <a href="#" className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-purple-600 text-white flex items-center justify-center shadow-lg">💬</a>
    </Section>
  );
}

export default GeneralSupportSection;