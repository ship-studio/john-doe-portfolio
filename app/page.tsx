"use client";

import Button from "@/components/Button";
import ProjectCard from "@/components/ProjectCard";
import Navbar from "@/components/Navbar";
import {
  FadeUp,
  FadeIn,
  SlideInLeft,
  SlideInRight,
  Parallax,
  StaggerContainer,
  StaggerItem,
} from "@/components/Motion";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Artisan E-commerce",
    description:
      "Full-stack marketplace for handcrafted goods with real-time inventory and Stripe payments.",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
    imageSrc: "/john_doe_work_1.jpg",
  },
  {
    title: "Analytics Dashboard",
    description: "Real-time SaaS metrics dashboard with data visualization.",
    tags: ["React", "D3.js", "Node.js"],
    imageSrc: "/john_doe_work_2.jpg",
  },
  {
    title: "Fitness App",
    description: "Mobile-first workout tracking with progress analytics.",
    tags: ["React Native", "Firebase"],
    imageSrc: "/john_doe_work_3.jpg",
  },
  {
    title: "Creative Agency Site",
    description:
      "Award-winning agency website featuring bold typography, smooth animations, and immersive storytelling.",
    tags: ["Next.js", "Framer Motion", "Sanity CMS"],
    imageSrc: "/john_doe_work_4.jpg",
  },
];

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Framer Motion",
  "GraphQL",
  "AWS",
  "Figma",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[80vh] px-6 pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 bg-glow-accent pointer-events-none" />
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2 md:gap-12 items-center">
            {/* Left: Text Content */}
            <div className="order-2 md:order-1">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="font-[family-name:var(--font-display)] text-7xl sm:text-8xl md:text-9xl font-bold tracking-tighter text-[var(--foreground)] leading-[0.9]">
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block"
                  >
                    JOHN
                  </motion.span>
                  <br />
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block text-[var(--accent)]"
                  >
                    DOE
                  </motion.span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 text-xl md:text-2xl text-[var(--muted)] max-w-md"
              >
                I build websites that people remember.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Button variant="primary" href="#projects">
                  View Work
                </Button>
                <Button variant="outline" href="#contact">
                  Contact
                </Button>
              </motion.div>
            </div>

            {/* Right: Portrait with Parallax */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="order-1 md:order-2"
            >
              <Parallax speed={0.3}>
                <div className="relative aspect-[4/5] max-w-sm mx-auto md:max-w-none md:ml-auto rounded-lg overflow-hidden">
                  <motion.img
                    src="/john_doe_headshot.jpg"
                    alt="John Doe - Web Developer"
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                </div>
              </Parallax>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative px-6 py-20 md:py-28 overflow-hidden">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            {/* Pull Quote */}
            <SlideInLeft>
              <blockquote className="border-l-4 border-[var(--accent)] pl-6 mb-8">
                <p className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-semibold text-[var(--foreground)] leading-tight">
                  &ldquo;Good design is invisible. Great design is
                  unforgettable.&rdquo;
                </p>
              </blockquote>
            </SlideInLeft>

            {/* Story */}
            <StaggerContainer className="space-y-4 text-lg text-[var(--muted)]" staggerDelay={0.15}>
              <StaggerItem>
                <p>
                  I&apos;ve spent the last 6 years turning complex problems into
                  simple, beautiful interfaces. What started as curiosity about
                  how websites work became an obsession with crafting digital
                  experiences that feel right.
                </p>
              </StaggerItem>
              <StaggerItem>
                <p>
                  My approach: understand the user first, write clean code second,
                  and never stop iterating. Every project is a chance to build
                  something people genuinely enjoy using.
                </p>
              </StaggerItem>
              <StaggerItem>
                <p className="text-[var(--foreground)] font-medium">
                  Based in Portland. Usually drinking coffee.
                </p>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="relative px-6 py-20 md:py-28 overflow-hidden border-y border-[var(--foreground)]/10">
        {/* Background gradient mesh */}
        <div className="absolute inset-0 bg-gradient-mesh pointer-events-none" />
        <div className="mx-auto max-w-6xl">
          {/* Two-column layout */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            {/* Left: Specialties */}
            <div>
              <FadeUp>
                <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-widest text-[var(--muted)] mb-10">
                  What I Do
                </h2>
              </FadeUp>

              <div className="space-y-8">
                {/* Frontend Card */}
                <FadeUp delay={0.1}>
                  <motion.div
                    className="group"
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <div className="flex items-start gap-5">
                      <span className="font-[family-name:var(--font-display)] text-5xl md:text-6xl font-bold text-[var(--accent)] leading-none">
                        01
                      </span>
                      <div className="pt-2">
                        <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold text-[var(--foreground)] mb-2">
                          Frontend Development
                        </h3>
                        <p className="text-[var(--muted)] leading-relaxed">
                          Pixel-perfect interfaces with smooth animations and rock-solid performance. I obsess over the details.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </FadeUp>

                {/* Full Stack Card */}
                <FadeUp delay={0.2}>
                  <motion.div
                    className="group"
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <div className="flex items-start gap-5">
                      <span className="font-[family-name:var(--font-display)] text-5xl md:text-6xl font-bold text-[var(--accent)] leading-none">
                        02
                      </span>
                      <div className="pt-2">
                        <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold text-[var(--foreground)] mb-2">
                          Full Stack Solutions
                        </h3>
                        <p className="text-[var(--muted)] leading-relaxed">
                          End-to-end applications from database architecture to deployment. One person, complete ownership.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </FadeUp>
              </div>
            </div>

            {/* Right: Tech Stack */}
            <div>
              <FadeUp>
                <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-widest text-[var(--muted)] mb-10">
                  Tech Stack
                </h2>
              </FadeUp>

              <StaggerContainer className="grid grid-cols-2 gap-x-8 gap-y-4" staggerDelay={0.05}>
                {skills.map((skill, index) => (
                  <StaggerItem key={skill}>
                    <motion.div
                      className="group flex items-center gap-3 py-3 border-b border-[var(--foreground)]/10 cursor-default"
                      whileHover={{ x: 4, borderColor: "var(--accent)" }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="text-xs text-[var(--muted)] font-mono">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-medium text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                        {skill}
                      </span>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative px-6 py-20 md:py-28 overflow-hidden">
        {/* Background soft glow */}
        <div className="absolute inset-0 bg-glow-soft pointer-events-none" />
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-widest text-[var(--muted)] mb-8">
              Selected Work
            </h2>
          </FadeUp>

          {/* 2x2 Grid */}
          <StaggerContainer className="grid gap-6 md:grid-cols-2" staggerDelay={0.15}>
            {projects.map((project) => (
              <StaggerItem key={project.title}>
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                  imageSrc={project.imageSrc}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section
        id="contact"
        className="relative bg-[var(--foreground)] text-[var(--background)] px-6 py-20 md:py-28 overflow-hidden"
      >
        {/* Background noise texture */}
        <div className="absolute inset-0 bg-noise pointer-events-none" />
        <div className="mx-auto max-w-6xl text-center">
          <FadeUp>
            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              LET&apos;S BUILD SOMETHING
              <br />
              <span className="text-[var(--accent)]">TOGETHER</span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.15}>
            <p className="text-lg opacity-80 max-w-md mx-auto mb-10">
              Have a project in mind? I&apos;d love to hear about it. Let&apos;s
              create something memorable.
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button
                variant="primary"
                href="mailto:john@example.com"
                className="min-w-[180px]"
              >
                john@example.com
              </Button>
            </div>
          </FadeUp>

          {/* Social Links */}
          <FadeIn delay={0.4}>
            <div className="mt-12 flex items-center justify-center gap-6">
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium opacity-60 hover:opacity-100 transition-opacity"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                GitHub
              </motion.a>
              <span className="opacity-30">•</span>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium opacity-60 hover:opacity-100 transition-opacity"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                LinkedIn
              </motion.a>
              <span className="opacity-30">•</span>
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium opacity-60 hover:opacity-100 transition-opacity"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                Twitter
              </motion.a>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
