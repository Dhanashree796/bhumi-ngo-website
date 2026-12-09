import { Metadata } from "next";
import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";
import { blogs } from "@/src/data/blogs";
import { images } from "@/src/data/images";
import { Section } from "@/components/ui/section";
import { ImageCard } from "@/components/ui/image-card";
import Link from "next/link";

type BlogPost = (typeof blogs.posts)[number];

function findPost(slug: string): BlogPost | undefined {
  return blogs.posts.find((post) => post.slug === slug);
}

export function generateStaticParams() {
  return blogs.posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = findPost(params.slug);

  if (!post) {
    return {
      title: "Blog Post Not Found - Bhumi",
      description: "The blog post you're looking for could not be found.",
    };
  }

  return {
    title: `${post.title} - Bhumi Blog`,
    description: post.excerpt,
  };
}

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  const post = findPost(params.slug);
  const postImage = images.blogs.posts.find(
    (img) => img.alt === post?.title
  ) || images.blogs.posts[0];

  if (!post) {
    return (
      <div className="flex flex-col flex-1 min-h-screen bg-white text-black">
        <Navbar />
        <main className="flex-1">
          <Section background="white" padding="sm">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
              <h1 className="text-5xl font-heading font-bold text-black mb-6">Blog Post Not Found</h1>
              <p className="text-lg text-black/80 mb-8">The blog post you&#39;re looking for could not be found.</p>
              <Link href="/blog" className="inline-flex items-center gap-2 px-9 py-4 text-lg font-medium text-white bg-[#75ac39] rounded-full border border-transparent hover:bg-[#5d8c2e] transition-colors no-underline">
                Back to Blog
              </Link>
            </div>
          </Section>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-white text-black">
      <Navbar />
      <main className="flex-1">
        <Section background="white" padding="sm">
          <div className="relative aspect-[16/9] overflow-hidden">
            <ImageCard
              src={postImage.src}
              alt={postImage.alt}
              aspectRatio="16:9"
              radius="xl"
              priority
            />
          </div>

          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-medium tracking-[0.1em] uppercase text-primary border border-primary/20 rounded-full bg-primary/5">
                {post.category}
              </span>
              <span className="text-xs text-black/50">{post.readTime}</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-heading font-bold text-black leading-tight mb-6">
              {post.title}
            </h1>

            <div className="flex items-center justify-between text-xs text-black/50 mb-10 border-b border-black/10 pb-6">
              <div className="flex items-center gap-1">
                <span className="font-medium text-black">{post.author}</span>
                <span>•</span>
                <span>{post.date}</span>
              </div>
            </div>

            <article className="prose prose-lg text-black/80 leading-relaxed max-w-none">
              <p className="text-lg font-medium mb-6">
                {post.excerpt}
              </p>
              <p className="mb-6">
                This blog post detail page is part of the Bhumi website recreation. The full article
                content would be rendered here, continuing the story of {post.title.toLowerCase()}.
              </p>
              <p className="mb-6">
                Bhumi continues to drive impact through volunteer-driven programmes across education,
                community development, and youth empowerment. Read more stories on the blog.
              </p>
            </article>

            <div className="mt-16 pt-8 border-t border-black/10 flex items-center justify-between">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors no-underline"
              >
                ← Back to all stories
              </Link>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
