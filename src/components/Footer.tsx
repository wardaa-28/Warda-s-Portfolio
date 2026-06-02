"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-8 px-6 border-t border-dark-border"
    >
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-muted text-sm">
          Designed &amp; built by{" "}
          <span className="text-primary">Warda Mujahid</span> &copy; 2025
        </p>
      </div>
    </motion.footer>
  );
}
