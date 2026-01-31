"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import {
  FadeUp,
  FadeIn,
  SlideInLeft,
  SlideInRight,
  Parallax,
  StaggerContainer,
  StaggerItem,
} from "@/components/Motion";

const journey = [
  {
    year: "2018",
    title: "The Beginning",
    description:
      "Started learning HTML and CSS out of curiosity. Built my first website—a terrible portfolio that I was inexplicably proud of.",
  },
  {
    year: "2019",
    title: "Going Deeper",
    description:
      "Discovered JavaScript and React. Landed my first freelance client. Realized I could actually do this for a living.",
  },
  {
    year: "2020",
    title: "Full Stack Journey",
    description:
      "Expanded into backend development. Node.js, databases, APIs—the whole stack. Started taking on more complex projects.",
  },
  {
    year: "2022",
    title: "Agency Experience",
    description:
      "Joined a digital agency. Worked with major brands, learned to collaborate at scale, and refined my craft under pressure.",
  },
  {
    year: "2024",
    title: "Independent",
    description:
      "Went solo. Now I partner directly with startups and businesses to build products that matter.",
  },
];

const values = [
  {
    title: "Craft Over Speed",
    description:
      "I'd rather ship something excellent in two weeks than something mediocre tomorrow. Quality compounds.",
  },
  {
    title: "Clear Communication",
    description:
      "No jargon, no disappearing acts. You'll always know where things stand and why decisions are made.",
  },
  {
    title: "User First",
    description:
      "Every pixel, every interaction, every line of code serves the person using it. That's the north star.",
  },
];

const interests = [
  "Specialty Coffee",
  "Vinyl Records",
  "Trail Running",
  "Film Photography",
  "Open Source",
  "Design Systems",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative px-6 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-glow-accent pointer-events-none" />
        <div className="mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Left: Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Parallax speed={0.2}>
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden">
                  <motion.img
                    src="/john_doe_headshot.jpg"
                    alt="John Doe"
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                </div>
              </Parallax>
            </motion.div>

            {/* Right: Intro */}
            <div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)] mb-4"
              >
                About Me
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--foreground)] mb-6"
              >
                I build things for the web that people actually enjoy using.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-lg text-[var(--muted)] leading-relaxed mb-8"
              >
                I'm John, a frontend developer and occasional full-stack wanderer based in Portland, Oregon. For the past 6 years, I've been turning complex problems into simple, intuitive interfaces.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <Button variant="primary" href="#contact">
                  Get In Touch
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="px-6 py-20 md:py-28 border-y border-[var(--foreground)]/10">
        <div className="mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20">
            <SlideInLeft>
              <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-6">
                The short version
              </h2>
              <div className="space-y-4 text-[var(--muted)] leading-relaxed">
                <p>
                  I fell into web development by accident. What started as building a website for a friend's band turned into an obsession with making things work beautifully on the internet.
                </p>
                <p>
                  These days, I specialize in React and Next.js, but I'm not religious about tools. Whatever gets the job done well, I'm game. I've worked with startups, agencies, and established companies—each teaching me something different about what "good" looks like.
                </p>
                <p className="text-[var(--foreground)] font-medium">
                  What hasn't changed: I still get unreasonably excited when a design comes together perfectly.
                </p>
              </div>
            </SlideInLeft>

            <SlideInRight>
              <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-6">
                When I'm not coding
              </h2>
              <p className="text-[var(--muted)] leading-relaxed mb-6">
                You'll find me exploring coffee shops, hunting for vinyl records, or somewhere on a trail trying to remember why I thought running was fun. I also spend probably too much time reading about design systems and typography.
              </p>
              <div className="flex flex-wrap gap-3">
                {interests.map((interest, index) => (
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="rounded-full bg-[var(--foreground)]/5 border border-[var(--foreground)]/10 px-4 py-2 text-sm text-[var(--foreground)]"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </SlideInRight>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="relative px-6 py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh pointer-events-none" />
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-widest text-[var(--muted)] mb-12">
              The Journey
            </h2>
          </FadeUp>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-[var(--foreground)]/10 transform md:-translate-x-1/2" />

            <StaggerContainer className="space-y-12" staggerDelay={0.15}>
              {journey.map((item, index) => (
                <StaggerItem key={item.year}>
                  <div
                    className={`relative grid md:grid-cols-2 gap-8 md:gap-16 ${
                      index % 2 === 0 ? "" : "md:direction-rtl"
                    }`}
                  >
                    {/* Year marker */}
                    <div
                      className={`hidden md:flex items-center ${
                        index % 2 === 0 ? "justify-end" : "justify-start md:order-2"
                      }`}
                    >
                      <span className="font-[family-name:var(--font-display)] text-6xl md:text-7xl font-bold text-[var(--accent)]/20">
                        {item.year}
                      </span>
                    </div>

                    {/* Content */}
                    <motion.div
                      className={`relative pl-8 md:pl-0 ${
                        index % 2 === 0 ? "md:pr-16" : "md:pl-16 md:order-1"
                      }`}
                      whileHover={{ x: index % 2 === 0 ? -4 : 4 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Dot on timeline */}
                      <div className="absolute left-0 md:left-auto md:right-0 top-2 w-3 h-3 rounded-full bg-[var(--accent)] transform -translate-x-1/2 md:translate-x-1/2"
                           style={{ [index % 2 === 0 ? 'right' : 'left']: '-1.5rem' }} />

                      <span className="md:hidden font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--accent)] mb-2 block">
                        {item.year}
                      </span>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--foreground)] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-[var(--muted)] leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="px-6 py-20 md:py-28 border-y border-[var(--foreground)]/10">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-widest text-[var(--muted)] mb-12">
              How I Work
            </h2>
          </FadeUp>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <FadeUp key={value.title} delay={index * 0.1}>
                <motion.div
                  className="group"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="font-[family-name:var(--font-display)] text-5xl font-bold text-[var(--accent)]/20 group-hover:text-[var(--accent)]/40 transition-colors">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--foreground)] mt-4 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-[var(--muted)] leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="contact"
        className="relative bg-[var(--foreground)] text-[var(--background)] px-6 py-20 md:py-28 overflow-hidden"
      >
        <div className="absolute inset-0 bg-noise pointer-events-none" />
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <FadeUp>
              <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-bold tracking-tight mb-6">
                Let's work together
              </h2>
            </FadeUp>

            <FadeUp delay={0.1}>
              <p className="text-lg opacity-80 mb-8">
                I'm currently available for freelance projects and interesting collaborations. If you have something in mind, I'd love to hear about it.
              </p>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="flex flex-wrap gap-4">
                <Button variant="primary" href="mailto:john@example.com">
                  john@example.com
                </Button>
                <Button variant="outline-inverted" href="/work">
                  View My Work
                </Button>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </div>
  );
}
