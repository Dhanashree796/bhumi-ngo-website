import { Metadata } from "next";
import { BlogPageClient } from "@/src/components/blogs/BlogPageClient";

export const metadata: Metadata = {
  title: "Bhumi Blog - Volunteer Stories, Events & Impact Updates",
  description:
    "Stories from the Bhumi community - volunteer journeys, event recaps and impact updates from India's largest youth volunteering movement, since 2010.",
};

export default function BlogsPage() {
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-white text-black">
      <main className="flex-1">
        <BlogPageClient />
      </main>
    </div>
  );
}
