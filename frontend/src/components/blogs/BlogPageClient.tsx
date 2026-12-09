"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { blogs } from "@/src/data/blogs";
import { BlogCard } from "@/src/components/blogs/BlogCard";

const CATEGORIES = ["All","Volunteers","Volunteering","Join Us","Must Read","Humans of Bhumi","Ignite","Catalyse","School Transformation","Events","CSR"];

export const BlogPageClient = () => {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const filtered = useMemo(() => {
    let list = [...blogs.posts];
    if (cat !== "All") list = list.filter(p => p.category === cat);
    if (q.trim()) {
      const t = q.toLowerCase();
      list = list.filter(p => p.title.toLowerCase().includes(t) || p.author.toLowerCase().includes(t) || p.category.toLowerCase().includes(t));
    }
    return list;
  }, [q, cat]);

  return (
    <div className="flex flex-col flex-1">
      <nav className="w-full bg-[#1b3a2d] text-white py-3 px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold">
          <span>Bhumi</span>
          <span className="w-1.5 h-1.5 bg-[#f4ac3b] rounded-full" />
          <span>Blogs</span>
          <span className="text-xs text-white/70 ml-3">CHANGE TODAY · CHANGE TOMORROW</span>
        </div>
        <div className="flex gap-6 text-sm">
          <span>All Stories</span>
          <a href="https://bhumi.ngo" target="_blank" rel="noreferrer" className="hover:underline">Bhumi.ngo ↗</a>
        </div>
      </nav>

      <section className="bg-gradient-to-br from-[#1b3a2d] to-[#2d6a4f] text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="text-4xl md:text-5xl font-bold mb-4">Stories from the Bhumi community</motion.h1>
          <p className="text-white/80 mb-6">Volunteer journeys, event recaps and updates from Bhumi — Change Today ... Change Tomorrow.</p>
          <div className="relative mb-8">
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search stories by title, author or category..." className="w-full rounded-full pl-12 pr-10 py-3 text-black" />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">🔍</span>
            {q && <button onClick={()=>setQ("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">✕</button>}
          </div>
          <div className="flex gap-12 flex-wrap">
            <div><div className="text-4xl font-bold text-[#f4ac3b]">612</div><div className="text-xs uppercase text-white/70">Stories</div></div>
            <div><div className="text-4xl font-bold text-[#f4ac3b]">23</div><div className="text-xs uppercase text-white/70">Categories</div></div>
            <div><div className="text-4xl font-bold text-[#f4ac3b]">2010–2025</div><div className="text-xs uppercase text-white/70">Years Archived</div></div>
          </div>
        </div>
      </section>

      <div className="bg-[#f7f6f0] px-6 py-4 overflow-x-auto">
        <div className="max-w-5xl mx-auto flex gap-3">
          {CATEGORIES.map(c => (
            <button key={c} onClick={()=>setCat(c)} className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${cat===c ? "bg-[#1b3a2d] text-white" : "bg-[#d9efe4] text-[#1b3a2d]"}`}>{c}</button>
          ))}
        </div>
      </div>

      <section className="max-w-5xl mx-auto px-6 py-12 w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">All Stories</h2>
          <span className="text-sm text-gray-500">{filtered.length} stories</span>
        </div>
        {filtered.length === 0 ? (
          <p className="text-gray-500">No stories match your filters.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map(p => (
              <BlogCard key={p.slug} slug={p.slug} title={p.title} category={p.category} excerpt={p.excerpt} date={p.date} author={p.author} readTime={p.readTime} image="/images/blog/default.jpg" alt={p.title} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};