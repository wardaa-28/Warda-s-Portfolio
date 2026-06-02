"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const experiences = [
  {
    role: "Freelance React Native Developer",
    company: "Fiverr / Upwork",
    period: "Nov 2025 — Present",
    location: "Rahim Yar Khan",
    description:
      "Delivering high-quality cross-platform apps for global clients.",
  },
  {
    role: "App Developer",
    company: "Startup",
    period: "Jun 2025 — Jan 2026",
    location: "Murree",
    description:
      "Built AI agents, streaming avatars, and cross-platform apps as solo developer.",
  },
  {
    role: "React Native Developer",
    company: "AZLOGICS (PVT) LTD",
    period: "Jan 2025 — Oct 2025",
    location: "Rahim Yar Khan",
    description:
      "API integrations, performance optimization, Agile workflows, React Native Debugger.",
  },
  {
    role: "React Native Developer",
    company: "Devens AI",
    period: "Jul 2025 — Sep 2025",
    location: "Lahore",
    description:
      "Android apps, real-time chat/video call with WebRTC + Socket.IO, push notifications.",
  },
  {
    role: "React Native Intern",
    company: "Hello World Technologies",
    period: "May 2024 — Sep 2024",
    location: "Rahim Yar Khan",
    description:
      "Debugging, API integration, state management, Agile team collaboration.",
  },
];

export default function Experience() {
  return (
    <SectionWrapper id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-bold text-white mb-4"
        >
          Work <span className="text-primary">Experience</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="w-12 h-1 bg-primary mb-12"
        />

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[18px] top-0 bottom-0 w-[2px] bg-dark-border hidden sm:block" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="relative pl-0 sm:pl-14"
              >
                {/* Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i + 0.2, type: "spring", stiffness: 200 }}
                  className="hidden sm:block absolute left-[11px] top-1.5 w-4 h-4 rounded-full bg-dark-base border-2 border-primary"
                />

                <div className="bg-dark-card border border-dark-border rounded-xl p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                    <h3 className="text-white font-semibold text-lg">
                      {exp.role}
                    </h3>
                    <span className="text-primary text-xs font-medium">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-muted text-sm mb-1">
                    {exp.company} — {exp.location}
                  </p>
                  <p className="text-muted/70 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
