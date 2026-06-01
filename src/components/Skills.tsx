"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const skillGroups = [
  {
    category: "Mobile",
    skills: ["React Native", "Expo", "Android Studio", "Redux", "Firebase"],
  },
  {
    category: "Frontend",
    skills: ["React", "JavaScript"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Nest.js", "PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "GitLab", "WebRTC", "Socket.IO"],
  },
];

export default function Skills() {
  return (
    <SectionWrapper id="skills" className="py-24 px-6 bg-dark-card/50">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-bold text-white mb-4"
        >
          Skills &amp; <span className="text-primary">Technologies</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="w-12 h-1 bg-primary mb-12"
        />

        <div className="space-y-10">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * gi, duration: 0.5 }}
            >
              <h3 className="text-white font-semibold text-lg mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * si, duration: 0.3 }}
                    whileHover={{ scale: 1.05, backgroundColor: "#14b8a6", color: "#0a0a0a" }}
                    className="px-4 py-2 bg-dark-card border border-dark-border text-muted rounded-full text-sm font-medium transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
