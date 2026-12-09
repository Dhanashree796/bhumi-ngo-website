"use client";

import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import Link from "next/link";
import { about } from "@/src/data/about";

export const AboutPolicies = () => {
  const { heading, policies } = about.policies;

  return (
    <Section padding="md" background="cream">
      <Container size="xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-7xl font-heading font-semibold tracking-tight text-black leading-tight mb-8">
            {heading}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-xl mx-auto"
        >
          <ol className="list-decimal list-inside space-y-4 text-lg text-black/80 leading-relaxed">
            {policies.map((policy, i) => (
              <li key={i} className="pl-2">
                <Link
                  href={policy.href}
                  className="text-primary font-medium hover:underline transition-colors"
                >
                  {policy.label}
                </Link>
              </li>
            ))}
          </ol>
        </motion.div>
      </Container>
    </Section>
  );
};
