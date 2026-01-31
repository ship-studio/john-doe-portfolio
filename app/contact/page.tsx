"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import {
  FadeUp,
  SlideInLeft,
  SlideInRight,
  StaggerContainer,
  StaggerItem,
} from "@/components/Motion";

const contactMethods = [
  {
    label: "Email",
    value: "john@example.com",
    href: "mailto:john@example.com",
    description: "Best for project inquiries",
  },
  {
    label: "LinkedIn",
    value: "/in/johndoe",
    href: "https://linkedin.com",
    description: "Let's connect professionally",
  },
  {
    label: "Twitter",
    value: "@johndoe",
    href: "https://twitter.com",
    description: "For quick questions",
  },
];

const faqs = [
  {
    question: "What's your typical project timeline?",
    answer:
      "Most projects take 4-8 weeks from kickoff to launch, depending on scope. I'll give you a realistic timeline during our initial conversation.",
  },
  {
    question: "Do you work with clients remotely?",
    answer:
      "Absolutely. Most of my clients are remote. I use async communication tools and schedule video calls when needed to keep things moving smoothly.",
  },
  {
    question: "What's your rate?",
    answer:
      "I typically work on project-based pricing rather than hourly. This gives you predictability and me the flexibility to focus on quality over hours.",
  },
];

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    project: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form would submit to Formspark here
    console.log("Form submitted:", formState);
  };

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative px-6 pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-glow-accent pointer-events-none" />
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)] mb-4"
            >
              Get In Touch
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--foreground)] mb-6"
            >
              Let's build something great together.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-[var(--muted)] leading-relaxed"
            >
              Have a project in mind? I'd love to hear about it. Fill out the form below or reach out directly—I typically respond within 24 hours.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-5 gap-16 lg:gap-20">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <SlideInLeft>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-[var(--foreground)] mb-2"
                      >
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-lg bg-[var(--foreground)]/5 border border-[var(--foreground)]/10 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                        placeholder="Your name"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[var(--foreground)] mb-2"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-lg bg-[var(--foreground)]/5 border border-[var(--foreground)]/10 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  {/* Project Type */}
                  <div>
                    <label
                      htmlFor="project"
                      className="block text-sm font-medium text-[var(--foreground)] mb-2"
                    >
                      What type of project?
                    </label>
                    <select
                      id="project"
                      value={formState.project}
                      onChange={(e) =>
                        setFormState({ ...formState, project: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg bg-[var(--foreground)]/5 border border-[var(--foreground)]/10 text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors appearance-none cursor-pointer"
                    >
                      <option value="">Select a project type</option>
                      <option value="website">Website / Landing Page</option>
                      <option value="webapp">Web Application</option>
                      <option value="ecommerce">E-commerce</option>
                      <option value="mobile">Mobile App</option>
                      <option value="other">Something Else</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-[var(--foreground)] mb-2"
                    >
                      Tell me about your project
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={6}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg bg-[var(--foreground)]/5 border border-[var(--foreground)]/10 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
                      placeholder="What are you building? What's the timeline? Any specific requirements?"
                    />
                  </div>

                  {/* Submit */}
                  <div className="flex items-center justify-between gap-4 pt-4">
                    <Button variant="primary">
                      Send Message
                    </Button>
                    <p className="text-xs text-[var(--muted)]">
                      Powered by{" "}
                      <a
                        href="https://formspark.io"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-[var(--accent)] transition-colors"
                      >
                        Formspark
                      </a>
                    </p>
                  </div>
                </form>
              </SlideInLeft>
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-2">
              <SlideInRight>
                <div className="lg:sticky lg:top-32 space-y-10">
                  {/* Direct Contact */}
                  <div>
                    <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-widest text-[var(--muted)] mb-6">
                      Prefer Email?
                    </h2>
                    <a
                      href="mailto:john@example.com"
                      className="group inline-flex items-center gap-2"
                    >
                      <span className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                        john@example.com
                      </span>
                      <motion.svg
                        className="w-6 h-6 text-[var(--accent)]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.2 }}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </motion.svg>
                    </a>
                  </div>

                  {/* Social Links */}
                  <div>
                    <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-widest text-[var(--muted)] mb-6">
                      Connect
                    </h2>
                    <div className="space-y-4">
                      {contactMethods.slice(1).map((method) => (
                        <motion.a
                          key={method.label}
                          href={method.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between py-3 border-b border-[var(--foreground)]/10"
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div>
                            <span className="font-medium text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                              {method.label}
                            </span>
                            <p className="text-sm text-[var(--muted)]">
                              {method.description}
                            </p>
                          </div>
                          <svg
                            className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </motion.a>
                      ))}
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-widest text-[var(--muted)] mb-4">
                      Based In
                    </h2>
                    <p className="text-[var(--foreground)]">
                      Portland, Oregon
                      <span className="block text-sm text-[var(--muted)] mt-1">
                        Available for remote work worldwide
                      </span>
                    </p>
                  </div>
                </div>
              </SlideInRight>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 py-20 md:py-28 border-t border-[var(--foreground)]/10">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-widest text-[var(--muted)] mb-12">
              Common Questions
            </h2>
          </FadeUp>

          <StaggerContainer className="grid md:grid-cols-3 gap-8 md:gap-12" staggerDelay={0.1}>
            {faqs.map((faq) => (
              <StaggerItem key={faq.question}>
                <motion.div
                  className="group"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--foreground)] mb-3 group-hover:text-[var(--accent)] transition-colors">
                    {faq.question}
                  </h3>
                  <p className="text-[var(--muted)] leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative bg-[var(--foreground)] text-[var(--background)] px-6 py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-noise pointer-events-none" />
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold tracking-tight">
                Not ready to start a project?
              </h2>
              <p className="text-[var(--background)]/70 mt-2">
                No problem. Check out my work or learn more about my background.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" href="/work">
                View Work
              </Button>
              <Button variant="outline-inverted" href="/about">
                About Me
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
