"use client";

import { bhumiCare } from "@/src/data/bhumi-care";

interface TextBlock {
  type: "p";
  content: string;
  strong?: boolean;
}

interface ListBlock {
  type: "ol" | "ul";
  items: readonly string[];
}

interface CTABlock {
  type: "cta";
  label: string;
  href: string;
  external?: boolean;
}

type Block = TextBlock | ListBlock | CTABlock;

function renderBlock(block: Block, index: number) {
  if (block.type === "p") {
    return (
      <p
        key={index}
        className={`
          text-lg text-black leading-relaxed mb-6
          ${block.strong ? "font-semibold" : ""}
        `}
        dangerouslySetInnerHTML={{ __html: block.content }}
      />
    );
  }

  if (block.type === "ol" || block.type === "ul") {
    const ListTag = block.type === "ol" ? "ol" : "ul";
    return (
      <ListTag
        key={index}
        className="list-disc pl-6 space-y-2 text-lg text-black leading-relaxed mb-6"
      >
        {block.items.map((item, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
        ))}
      </ListTag>
    );
  }

  if (block.type === "cta") {
    return (
      <a
        key={index}
        href={block.href}
        target={block.external ? "_blank" : undefined}
        rel={block.external ? "noopener noreferrer" : undefined}
        className="inline-flex items-center justify-center gap-2 px-9 py-4 text-lg font-medium text-white bg-[#75ac39] rounded-full border border-transparent hover:bg-[#5d8c2e] transition-colors no-underline"
      >
        {block.label}
      </a>
    );
  }

  return null;
}

export function BhumiCareDocument() {
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-white text-black">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-6xl md:text-7xl font-heading font-bold tracking-tight text-black leading-tight mb-4">
          {bhumiCare.title}
        </h1>
        <p className="text-xl md:text-2xl font-heading italic text-black mb-12">
          {bhumiCare.subtitle}
        </p>

        {bhumiCare.sections.map((section) => {
          if ("subsections" in section) {
            return (
              <section key={section.id} id={section.id} className="mb-16">
                {section.heading && (
                  <h2
                    className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-black mb-8"
                    id={section.id}
                    tabIndex={-1}
                  >
                    {section.heading}
                  </h2>
                )}
                {section.subsections.map((subsection, subIdx) => (
                  <div key={subIdx} className="mb-12">
                    <h3
                      className="text-2xl md:text-3xl font-heading font-semibold tracking-tight text-black mb-4"
                    >
                      {subsection.heading}
                    </h3>
                    {subsection.blocks.map((block, blockIdx) => (
                      renderBlock(block, blockIdx)
                    ))}
                  </div>
                ))}
              </section>
            );
          }

          return (
            <section key={section.id} id={section.id} className="mb-16">
              {section.heading && (
                <h2
                  className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-black mb-8"
                  id={section.id}
                  tabIndex={-1}
                >
                  {section.heading}
                </h2>
              )}
              {section.blocks.map((block, blockIdx) => (
                renderBlock(block, blockIdx)
              ))}
            </section>
          );
        })}
      </div>
    </div>
  );
}

export default BhumiCareDocument;
