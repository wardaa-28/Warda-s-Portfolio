"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

export default function About() {
  return (
    <SectionWrapper id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-bold text-white mb-4"
        >
          About <span className="text-primary">Me</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="w-12 h-1 bg-primary mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-muted text-base sm:text-lg leading-relaxed max-w-3xl mb-12"
        >
          Passionate developer with 2.5 years experience building cross-platform
          mobile and web apps. Skilled in React Native, React.js, Node.js,
          PostgreSQL, Firebase. CS student (6th semester).
        </motion.p>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="bg-dark-card border border-dark-border rounded-xl p-6 text-center"
          >
            <div className="text-4xl font-bold text-primary mb-2">4+</div>
            <div className="text-muted text-sm font-medium">Companies</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="bg-dark-card border border-dark-border rounded-xl p-6 text-center"
          >
            <div className="text-4xl font-bold text-primary mb-2">10+</div>
            <div className="text-muted text-sm font-medium">
              Projects Delivered
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
