import React, { useEffect, useState } from "react";

function DarkModeToggle() {
  const [darkMode, setDarkMode] = useState(() => {
    return document.documentElement.classList.contains("dark");
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(prev => !prev)}
      className="w-12 h-6 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center px-1 transition-colors duration-300"
    >
      <div
        className={`w-4 h-4 bg-white rounded-full shadow transform transition-transform duration-300 ${
          darkMode ? "translate-x-6" : ""
        }`}
      />
    </button>
  );
}

export default DarkModeToggle;
