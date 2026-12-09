"use client";

import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { blogs } from "@/src/data/blogs";
import { images } from "@/src/data/images";
import { BlogCard } from "./BlogCard";
import { staggerContainer, staggerItem } from "@/components/ui/animations";
import { motion } from "framer-motion";

export function BlogListing() {
  const posts = blogs.posts;
  const blogImages = images.blogs.posts;

  return (
    <Section background="white" padding="lg">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible">
        <SectionHeading
          kicker="Latest Stories"
          title="Stories from the Bhumi Community"
          subtitle="Explore volunteer journeys, event recaps, and impact updates from India's largest youth volunteering movement."
          className="max-w-3xl mx-auto text-center mb-16"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={post.slug}
              variants={staggerItem}
              custom={index}
              initial="hidden"
              animate="visible"
            >
              <BlogCard
                slug={post.slug}
                title={post.title}
                category={post.category}
                excerpt={post.excerpt}
                date={post.date}
                author={post.author}
                readTime={post.readTime}
                image={blogImages[index]?.src || images.blogs.hero.src}
                alt={blogImages[index]?.alt || images.blogs.hero.alt}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}

export default BlogListing;
