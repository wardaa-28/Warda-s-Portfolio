"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { projects } from "@/data/projects";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05 },
  },
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};

export default function Projects() {
  return (
    <SectionWrapper id="projects" className="py-24 px-6 bg-dark-card/50">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-bold text-white mb-4"
        >
          Featured <span className="text-primary">Projects</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="w-12 h-1 bg-primary mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              whileHover={{ y: -6, boxShadow: "0 0 30px rgba(20, 184, 166, 0.15)" }}
              className="bg-dark-card border border-dark-border rounded-xl p-6 flex flex-col transition-shadow duration-300"
            >
              <h3 className="text-white font-semibold text-lg mb-2">
                {project.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-4 flex-1">
                {project.shortDesc}
              </p>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2 mb-5"
              >
                {project.tags.map((tag) => (
                  <motion.span
                    key={tag}
                    variants={tagVariants}
                    className="px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-xs font-medium rounded-full"
                  >
                    {tag}
                  </motion.span>
                ))}
              </motion.div>
              <Link
                href={`/projects/${project.slug}`}
                className="group inline-flex items-center gap-2 text-primary text-sm font-medium hover:text-primary-dark transition-colors"
              >
                View Project
                <motion.svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  animate={{ x: 0 }}
                  whileHover={{ x: 3 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </motion.svg>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
