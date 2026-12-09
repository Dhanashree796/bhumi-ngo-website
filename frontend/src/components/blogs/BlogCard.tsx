"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type BlogCardProps = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  author: string;
  readTime: string;
  image: string;
  alt: string;
};

export function BlogCard({
  slug,
  title,
  category,
  excerpt,
  date,
  author,
  readTime,
  image,
  alt,
}: BlogCardProps) {
  return (
    <Link href={`/blog/${slug}`} className="block no-underline">
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex flex-col overflow-hidden bg-white border border-black/10 rounded-[10px] shadow-sm transition-all duration-300 w-[224px] max-w-full"
      >
        <div className="relative h-[140px] overflow-hidden rounded-t-xl bg-gradient-to-br from-[#1b3a2d] to-[#f4ac3b] flex items-center justify-center text-white/40 text-sm">
          {category}
        </div>

        <div className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-medium tracking-[0.1em] uppercase text-primary border border-primary/20 rounded-full bg-primary/5">
              {category}
            </span>
            <span className="text-xs text-black/50">{readTime}</span>
          </div>

          <h3 className="text-xl font-heading font-bold text-black leading-tight mb-2 group-hover:text-primary transition-colors">
            {title}
          </h3>

          <p className="text-black/80 leading-relaxed mb-4 line-clamp-3">
            {excerpt}
          </p>

          <div className="flex items-center justify-between text-xs text-black/50 border-t border-black/10 pt-3">
            <div className="flex items-center gap-1">
              <span className="font-medium text-black">{author}</span>
              <span>•</span>
              <span>{date}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export default BlogCard;
