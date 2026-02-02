import React from "react";
import { FaPython, FaGitAlt, FaLinux, FaHtml5, FaCss3Alt } from "react-icons/fa";
import {
  SiJavascript,
  SiDjango,
  SiTensorflow,
  SiGooglecloud,
  SiMongodb,
  SiMysql,
  SiDocker,
} from "react-icons/si";

const skills = [
  { name: "Python", icon: <FaPython size={28} className="text-blue-500" /> },
  { name: "Machine Learning", icon: <SiTensorflow size={28} className="text-orange-500" /> },
  { name: "Computer Vision", icon: <SiTensorflow size={28} className="text-orange-400" /> },
  { name: "Natural Language Processing", icon: <SiTensorflow size={28} className="text-orange-300" /> },

  { name: "Pandas & NumPy", icon: <SiTensorflow size={28} className="text-gray-500" /> },
  { name: "SQL", icon: <SiMysql size={28} className="text-blue-600" /> },

  { name: "Django & REST APIs", icon: <SiDjango size={28} className="text-green-700" /> },

  { name: "Google Cloud Platform", icon: <SiGooglecloud size={28} className="text-blue-500" /> },

  { name: "MongoDB", icon: <SiMongodb size={28} className="text-green-700" /> },
  { name: "MySQL", icon: <SiMysql size={28} className="text-blue-700" /> },

  { name: "Docker (Basic)", icon: <SiDocker size={28} className="text-blue-400" /> },
  { name: "Git & GitHub", icon: <FaGitAlt size={28} className="text-red-500" /> },
  { name: "Linux", icon: <FaLinux size={28} className="text-gray-800 dark:text-gray-200" /> },

  { name: "JavaScript", icon: <SiJavascript size={28} className="text-yellow-400" /> },
  { name: "HTML5", icon: <FaHtml5 size={28} className="text-orange-500" /> },
  { name: "CSS3", icon: <FaCss3Alt size={28} className="text-blue-600" /> },
];

function Skills() {
  return (
    <section
      id="skills"
      className="py-20 bg-white dark:bg-gray-900 px-6 transition-colors duration-300"
    >
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-900 dark:text-gray-100">
        Skills & Technologies
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {skills.map((skill, i) => (
          <div
            key={i}
            className="p-6 bg-gray-100 dark:bg-gray-800 rounded-xl text-center shadow hover:shadow-lg transition-colors duration-300"
          >
            <div className="mb-3 flex justify-center">{skill.icon}</div>
            <p className="font-medium text-gray-900 dark:text-gray-100">
              {skill.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
