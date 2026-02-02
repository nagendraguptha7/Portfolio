import React from "react";

function Projects() {
  return (
    <section
      id="projects"
      className="py-20 bg-white dark:bg-gray-900 px-6 transition-colors duration-300"
    >
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-900 dark:text-gray-100">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">

        <ProjectCard
          title="AI-Based System Crash Prediction"
          description="Real-time machine learning system predicting computer failures using live CPU, RAM, disk, and network telemetry with XGBoost and time-series features."
          link="https://github.com/nagendraguptha7/AI-Based-Crash-Prediction-System"
        />

        <ProjectCard
          title="Bheema AI – Virtual Gym Assistant"
          description="Computer vision system using MediaPipe and OpenCV to detect human posture in real time and prevent workout injuries with Django backend services."
          link="https://github.com/nagendraguptha7/edge-vision-system"
        />

        <ProjectCard
          title="Mess Menu Website"
          description="Full-stack Django student portal displaying daily meal schedules with real-time updates, filters, and backend APIs."
          link="https://github.com/nagendraguptha7/windows-os-process-monitor"
        />

        <ProjectCard
          title="Movie Recommendation System"
          description="Hybrid recommendation engine combining content-based and collaborative filtering approaches using Python and Scikit-learn."
          link="https://github.com/nagendraguptha7/MOVIE-RECOMMENDATION-SYSTEM"
        />

      </div>
    </section>
  );
}

function ProjectCard({ title, description, link }) {
  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-800 shadow rounded transition-colors duration-300">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
        {title}
      </h3>

      <p className="text-gray-600 dark:text-gray-300 mt-2">
        {description}
      </p>

      <a
        href={link}
        target="_blank"
        rel="noreferrer"
        className="text-blue-600 dark:text-blue-400 mt-3 inline-block font-medium"
      >
        View on GitHub →
      </a>
    </div>
  );
}

export default Projects;
