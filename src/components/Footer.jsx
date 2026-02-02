import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer
      id="footer"
      className="py-6 bg-gray-100 dark:bg-gray-900 text-center mt-16 transition-colors duration-300"
    >
      <div className="flex justify-center gap-6 text-xl mb-4 text-gray-700 dark:text-gray-200">
        <a
          href="https://github.com/nagendraguptha7"
          target="_blank"
          rel="noreferrer"
          className="hover:text-blue-600 dark:hover:text-blue-400"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/nagendra-guptha-ba769b25a/"
          target="_blank"
          rel="noreferrer"
          className="hover:text-blue-600 dark:hover:text-blue-400"
        >
          <FaLinkedin />
        </a>

        <a
          href="mailto:nagendra.guptha777@gmail.com?subject=Contact from Portfolio"
          className="hover:text-blue-600 dark:hover:text-blue-400"
        >
          <FaEnvelope />
        </a>
      </div>

      <p className="text-gray-600 dark:text-gray-400 text-sm">
        © 2026 Nagendra Guptha. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
