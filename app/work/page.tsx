"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import {
  FadeUp,
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/Motion";

const projects = [
  {
    title: "Artisan E-commerce",
    description:
      "Full-stack marketplace for handcrafted goods with real-time inventory and Stripe payments.",
    longDescription:
      "A complete e-commerce platform built for artisans and craftspeople. Features include real-time inventory management, secure Stripe payment processing, seller dashboards, and a beautifully responsive storefront that showcases products the way they deserve.",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS"],
    imageSrc: "/john_doe_work_1.jpg",
    year: "2024",
    role: "Full Stack Development",
  },
  {
    title: "Analytics Dashboard",
    description: "Real-time SaaS metrics dashboard with data visualization.",
    longDescription:
      "A powerful analytics platform that transforms complex data into actionable insights. Built with performance in mind, it handles millions of data points while maintaining smooth 60fps interactions. Custom D3.js visualizations bring the numbers to life.",
    tags: ["React", "D3.js", "Node.js", "WebSockets"],
    imageSrc: "/john_doe_work_2.jpg",
    year: "2023",
    role: "Frontend Development",
  },
  {
    title: "Fitness App",
    description: "Mobile-first workout tracking with progress analytics.",
    longDescription:
      "A cross-platform fitness application that makes workout tracking effortless. Features include custom workout builders, progress photography, social challenges, and detailed analytics that help users understand their fitness journey over time.",
    tags: ["React Native", "Firebase", "TypeScript"],
    imageSrc: "/john_doe_work_3.jpg",
    year: "2023",
    role: "Mobile Development",
  },
  {
    title: "Creative Agency Site",
    description:
      "Award-winning agency website featuring bold typography, smooth animations, and immersive storytelling.",
    longDescription:
      "A showcase website for a creative agency that needed to make a statement. Heavy focus on performance despite rich animations, accessibility, and a CMS that empowers their team to keep content fresh without developer intervention.",
    tags: ["Next.js", "Framer Motion", "Sanity CMS", "GSAP"],
    imageSrc: "/john_doe_work_4.jpg",
    year: "2024",
    role: "Design & Development",
  },
];

const stats = [
  { number: "50+", label: "Projects Completed" },
  { number: "6", label: "Years Experience" },
  { number: "30+", label: "Happy Clients" },
];

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative px-6 pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-glow-accent pointer-events-none" />
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)] mb-4"
            >
              Selected Work
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--foreground)] mb-6"
            >
              Projects that solve real problems for real people.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-[var(--muted)] leading-relaxed"
            >
              A collection of work I'm proud of—from e-commerce platforms to data visualizations. Each project taught me something new about building things that matter.
            </motion.p>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-12 mt-12 pt-12 border-t border-[var(--foreground)]/10"
          >
            {stats.map((stat, index) => (
              <div key={stat.label}>
                <motion.span
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-bold text-[var(--accent)]"
                >
                  {stat.number}
                </motion.span>
                <p className="text-sm text-[var(--muted)] mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="space-y-24 md:space-y-32">
            {projects.map((project, index) => (
              <FadeUp key={project.title} delay={index * 0.1}>
                <motion.article
                  className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${
                    index % 2 === 1 ? "md:direction-rtl" : ""
                  }`}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Image */}
                  <div className={`${index % 2 === 1 ? "md:order-2" : ""}`}>
                    <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-[var(--foreground)]/5">
                      <motion.img
                        src={project.imageSrc}
                        alt={project.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.03 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`${index % 2 === 1 ? "md:order-1 md:text-right" : ""}`}>
                    <div className={`flex items-center gap-4 mb-4 ${index % 2 === 1 ? "md:justify-end" : ""}`}>
                      <span className="text-sm text-[var(--muted)]">{project.year}</span>
                      <span className="w-8 h-px bg-[var(--foreground)]/20" />
                      <span className="text-sm text-[var(--muted)]">{project.role}</span>
                    </div>

                    <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold text-[var(--foreground)] mb-4">
                      {project.title}
                    </h2>

                    <p className="text-[var(--muted)] leading-relaxed mb-6">
                      {project.longDescription}
                    </p>

                    <div className={`flex flex-wrap gap-2 ${index % 2 === 1 ? "md:justify-end" : ""}`}>
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[var(--foreground)]/5 border border-[var(--foreground)]/10 px-3 py-1 text-xs font-medium text-[var(--foreground)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="px-6 py-20 md:py-28 border-y border-[var(--foreground)]/10">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-widest text-[var(--muted)] mb-12">
              How I Approach Projects
            </h2>
          </FadeUp>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discover",
                description: "Understanding the problem, the users, and the goals before writing any code.",
              },
              {
                step: "02",
                title: "Design",
                description: "Wireframes, prototypes, and design systems that set the foundation.",
              },
              {
                step: "03",
                title: "Develop",
                description: "Clean, maintainable code with a focus on performance and accessibility.",
              },
              {
                step: "04",
                title: "Deliver",
                description: "Thorough testing, smooth deployment, and ongoing support.",
              },
            ].map((item, index) => (
              <FadeUp key={item.step} delay={index * 0.1}>
                <motion.div
                  className="group"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="font-[family-name:var(--font-display)] text-4xl font-bold text-[var(--accent)]/20 group-hover:text-[var(--accent)]/40 transition-colors">
                    {item.step}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--foreground)] mt-3 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="relative bg-[var(--foreground)] text-[var(--background)] px-6 py-20 md:py-28 overflow-hidden"
      >
        <div className="absolute inset-0 bg-noise pointer-events-none" />
        <div className="mx-auto max-w-6xl text-center">
          <FadeUp>
            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Have a project in mind?
            </h2>
          </FadeUp>

          <FadeUp delay={0.1}>
            <p className="text-lg opacity-80 max-w-xl mx-auto mb-10">
              I'm always interested in hearing about new projects and opportunities. Let's talk about how we can work together.
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="primary" href="mailto:john@example.com">
                Start a Conversation
              </Button>
              <Button variant="outline-inverted" href="/about">
                Learn About Me
              </Button>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
