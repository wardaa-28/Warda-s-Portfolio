"use client";

import { motion, useMotionValue, animate } from "framer-motion";
import { useEffect, useState } from "react";
import SectionWrapper from "./SectionWrapper";

function AnimatedNumber({ to, suffix = "" }: { to: number; suffix?: string }) {
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const unsubscribe = count.on("change", (v) => setDisplay(Math.round(v)));
    const controls = animate(count, to, { duration: 2, delay: 0.4 });
    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [to, count]);

  return <span>{display}{suffix}</span>;
}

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
          I&apos;m a passionate full stack developer with 2.5 years of hands-on
          experience building cross-platform mobile and web applications that
          solve real-world problems. My expertise spans React Native and Expo
          for mobile development, React.js for modern web interfaces, and
          Node.js with Nest.js for robust backend systems. I work extensively
          with databases like PostgreSQL, MySQL, and MongoDB, and integrate
          real-time features using WebRTC and Socket.IO. On the state management
          side, I&apos;m proficient with Redux and Firebase. Currently pursuing my BS
          in Computer Science (6th semester), I balance academic knowledge with
          practical industry experience gained through roles at AZLOGICS, Devens
          AI, Hello World Technologies, and freelance clients on Fiverr and
          Upwork. I thrive on turning complex requirements into clean,
          performant, and user-friendly digital experiences.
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
            <div className="text-4xl font-bold text-primary mb-2">
              <AnimatedNumber to={4} suffix="+" />
            </div>
            <div className="text-muted text-sm font-medium">Companies</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="bg-dark-card border border-dark-border rounded-xl p-6 text-center"
          >
            <div className="text-4xl font-bold text-primary mb-2">
              <AnimatedNumber to={10} suffix="+" />
            </div>
            <div className="text-muted text-sm font-medium">
              Projects Delivered
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
