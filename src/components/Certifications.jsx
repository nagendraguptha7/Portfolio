import React from "react";

const certs = [
  {
    name: "Databases and SQL for Data Science",
    provider: "IBM",
    link: "https://coursera.org/share/14ea13a2f366cb61b4eeae4d180fa0db",
  },
  {
    name: "Data Structures",
    provider: "University of California, San Diego",
    link: "https://coursera.org/share/e034709a1b7624f76bf481322992be0e",
  },
  {
    name: "Introduction to Generative AI",
    provider: "Google",
    link: "https://www.skills.google/public_profiles/3549af9d-6620-47ab-a24b-d70064b67c78/badges/14949511",
  },
];

function Certifications() {
  return (
    <section
      id="certifications"
      className="py-20 bg-gray-50 dark:bg-gray-900 px-6 transition-colors duration-300"
    >
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-900 dark:text-gray-100">
        Certifications
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {certs.map((cert, index) => (
          <div
            key={index}
            className="p-6 bg-white dark:bg-gray-800 shadow rounded-lg hover:shadow-lg transition-colors duration-300"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              {cert.name}
            </h3>

            <p className="text-gray-500 dark:text-gray-400">
              {cert.provider}
            </p>

            <a
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 dark:text-blue-400 mt-2 inline-block font-medium"
            >
              View Certificate →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
