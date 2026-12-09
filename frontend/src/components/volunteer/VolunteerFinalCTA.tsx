"use client";

import { useState } from "react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import Image from "next/image";
import { PrimaryButton } from "@/components/ui/primary-button";

export const VolunteerFinalCTA = () => {
  const [form, setForm] = useState({
    firstName: "", lastName: "", mobile: "", email: "", location: "", pin: "", whatsapp: false, newsletter: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = "First name is required";
    if (!form.lastName.trim()) e.lastName = "Last name is required";
    if (!/^\d{10}$/.test(form.mobile)) e.mobile = "Enter a valid 10 digit mobile";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.location) e.location = "Please select a location";
    if (!/^\d{6}$/.test(form.pin)) e.pin = "Enter a valid 6 digit PIN code";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
  };

  const inputCls = "w-full border border-black/20 rounded-lg px-3 py-2 text-black";

  return (
    <Section padding="lg" background="white">
      <Container size="xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold leading-tight mb-6">
              Your city needs you.
              <br />
              Join the nearest <span className="text-[#f4ac3b] italic font-serif">club.</span>
            </h2>
            <p className="text-black/70 leading-relaxed mb-6">
              <span className="text-[#75ac39] font-bold">Thousands of volunteers across India started with one simple decision, to show up.</span>{" "}
              You don&apos;t need to have everything figured out. You just need to begin. Sign up today, get matched to your nearest Bhumi Club, and start the journey that changes far more than you expect.
            </p>
            <div className="relative w-full max-w-md h-64">
              <Image src="/images/home/cta/join-movement.jpg" alt="Volunteers working together" fill className="object-cover rounded-xl" sizes="400px" />
            </div>
          </div>
          <div className="border border-black/10 rounded-2xl p-6">
            <h3 className="text-2xl font-heading font-bold text-black mb-6">Volunteer Registration</h3>
            <form onSubmit={submit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Name * (First)</label>
                  <input className={inputCls} value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Last Name / Initials *</label>
                  <input className={inputCls} value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Mobile *</label>
                <div className="flex gap-2">
                  <select className="border border-black/20 rounded-lg px-2 py-2" defaultValue="+91">
                    <option value="+91">India (+91)</option>
                  </select>
                  <input className={inputCls} placeholder="Please enter your 10 digit mobile" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
                </div>
                {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">E-mail *</label>
                <input className={inputCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Location *</label>
                <select className={inputCls} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}>
                  <option value="">Please select</option>
                  <option value="chennai">Chennai</option>
                  <option value="bangalore">Bangalore</option>
                  <option value="mumbai">Mumbai</option>
                </select>
                {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">PIN Code *</label>
                <input className={inputCls} value={form.pin} onChange={(e) => setForm({ ...form, pin: e.target.value })} />
                <p className="text-xs text-black/50 mt-1">or ZIP Code, essential for Bhumi Club mapping</p>
                {errors.pin && <p className="text-red-500 text-xs mt-1">{errors.pin}</p>}
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.checked })} />
                Permission to contact over WhatsApp
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.newsletter} onChange={(e) => setForm({ ...form, newsletter: e.target.checked })} />
                Subscribe to Bhumi newsletter
              </label>
              <PrimaryButton size="lg" href="#">
                Submit
              </PrimaryButton>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
};
