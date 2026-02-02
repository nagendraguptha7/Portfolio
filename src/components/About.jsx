import React from "react";

function About() {
  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-gray-900 px-6 transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
          About Me
        </h2>

        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
          I am an AI/ML engineer with hands-on experience building real-time machine learning systems,
          computer vision applications, and recommendation engines using Python. I have worked on
          end-to-end projects involving live data processing, model training, and backend API
          deployment with Django.
        </p>

        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg mt-4">
          My work focuses on turning raw data into practical, production-style applications — from
          predicting system crashes using real-time telemetry to building posture detection systems
          that prevent workout injuries. I enjoy solving real-world problems with data-driven
          solutions and continuously improving model performance.
        </p>
      </div>
    </section>
  );
}

export default About;
