import React from "react";
import DarkModeToggle from "./DarkModeToggle";

function Navbar() {
  return (
    <nav className="w-full bg-white dark:bg-black shadow dark:shadow-gray-800 fixed top-0 left-0 z-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        
        <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400">
          Nagendra Guptha
        </h1>

        <div className="hidden md:flex gap-6 text-gray-700 dark:text-gray-200 font-medium">
          <a href="#hero" className="hover:text-blue-600 dark:hover:text-blue-400">Home</a>
          <a href="#about" className="hover:text-blue-600 dark:hover:text-blue-400">About</a>
          <a href="#skills" className="hover:text-blue-600 dark:hover:text-blue-400">Skills</a>
          <a href="#projects" className="hover:text-blue-600 dark:hover:text-blue-400">Projects</a>
          <a href="#footer" className="hover:text-blue-600 dark:hover:text-blue-400">Contact</a>
        </div>

        <DarkModeToggle />
      </div>
    </nav>
  );
}

export default Navbar;
