import React from "react";

function Experience() {
  return (
    <section
      id="experience"
      className="py-14 bg-gray-50 dark:bg-gray-900 px-6 transition-colors duration-300"
    >
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-900 dark:text-gray-100">
        Experience
      </h2>

      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 p-6 rounded-lg shadow transition-colors duration-300">
        <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400">
          ML Support Intern — EvaluAItor
        </h3>

        <p className="text-gray-500 dark:text-gray-400 mb-4">
          January 2025 – April 2025
        </p>

        <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
          <li>
            Worked on AI-driven interview preparation models that evaluate student responses
            and generate real-time feedback.
          </li>
          <li>
            Preprocessed large text and structured datasets and performed feature engineering
            to improve answer quality analysis.
          </li>
          <li>
            Trained and evaluated machine learning models for response scoring and recommendation
            improvements.
          </li>
          <li>
            Collaborated with development teams to integrate ML outputs into the student-facing platform.
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Experience;
