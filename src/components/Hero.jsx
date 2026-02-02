import React from "react";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 
      bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900"
    >
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-bold text-black dark:text-white"
      >
        Hi, I'm <span className="text-blue-600 dark:text-blue-400">Nagendra Guptha</span>
      </motion.h1>

      <p className="text-xl mt-4 text-gray-700 dark:text-gray-300">
        AI/ML Engineer • Real-Time ML Systems • Computer Vision & Backend Development
      </p>

      <div className="mt-6 flex gap-4">
        <a
          href="#projects"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          View Projects
        </a>
        <a
          href="#footer"
          className="px-6 py-3 bg-gray-200 dark:bg-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-700 transition"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}

export default Hero;
