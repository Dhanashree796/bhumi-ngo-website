"use client";

import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Section } from "@/components/ui/section";
import Image from "next/image";

export function ChildProtectionContactSection() {
  return (
    <Section background="white" padding="lg">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-center text-5xl md:text-7xl font-heading font-bold mb-12">
          <span className="text-[#F39A16]">Child Protection</span> <span className="text-[#555555]">Code Of Conduct</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-white border border-[#E9ECEB] rounded-[25px] p-8">
            <h3 className="text-3xl font-serif italic text-[#171717] mb-6">Child Protection Code Of Conduct For Children of India</h3>
            <Image src="/images/contact/children.jpg" alt="children" width={600} height={360} className="rounded-2xl w-full h-auto object-cover mb-6" />
            <Link href="#" className="inline-flex items-center gap-2 bg-[#F39A16] text-white px-6 py-3 rounded-full">
              Know More <span className="w-6 h-6 rounded-full bg-white text-[#F39A16] flex items-center justify-center">→</span>
            </Link>
          </div>
          <div>
            <Image src="/images/contact/girl.jpg" alt="girl" width={600} height={300} className="rounded-2xl w-full h-auto object-cover mb-6" />
            <p className="text-[24px] text-[#555555] mb-6">
              If you come across any violation of a childs life,<br />
              contact <strong>Bhumi’s Child Protection Committee</strong><br />
              via
            </p>
            <div className="space-y-4">
              <div className="bg-white border border-[#E9ECEB] rounded-[24px] p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#F39A16] flex items-center justify-center text-white"><Mail size={20} /></div>
                <div>
                  <p className="font-bold text-[#171717]">Our Mail</p>
                  <p className="text-[#555555] text-sm">child.protect@bhumi.ngo</p>
                </div>
              </div>
              <div className="bg-white border border-[#E9ECEB] rounded-[24px] p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#F39A16] flex items-center justify-center text-white"><Phone size={20} /></div>
                <div>
                  <p className="font-bold text-[#171717]">Our Contact</p>
                  <p className="text-[#555555] text-sm">87544-13255</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default ChildProtectionContactSection;