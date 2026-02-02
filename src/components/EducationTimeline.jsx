import React from "react";

const education = [
  {
    year: "2022 – Present",
    title: "B.Tech in Artificial Intelligence & Machine Learning",
    place: "Woxsen University",
    desc: "GPA: 3.2 / 4.0",
  },
  {
    year: "2020 – 2022",
    title: "Intermediate",
    place: "Narayana College",
    desc: "Percentage: 92%",
  },
  {
    year: "2016 – 2020",
    title: "High School (ICSE Board)",
    place: "SSPS",
    desc: "Score: 9.2 / 10",
  },
];

function EducationTimeline() {
  return (
    <section
      id="education"
      className="py-20 bg-white dark:bg-gray-900 px-6 transition-colors duration-300"
    >
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-900 dark:text-gray-100">
        Education
      </h2>

      <div className="relative border-l-4 border-blue-600 dark:border-blue-400 max-w-3xl mx-auto">
        {education.map((item, index) => (
          <div
            key={index}
            className="ml-6 mb-10 bg-gray-100 dark:bg-gray-800 rounded-lg p-5 shadow transition-colors duration-300"
          >
            <div className="text-blue-600 dark:text-blue-400 font-semibold">
              {item.year}
            </div>

            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              {item.title}
            </h3>

            <p className="text-gray-700 dark:text-gray-300">
              {item.place}
            </p>

            <p className="text-gray-600 dark:text-gray-400">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default EducationTimeline;
