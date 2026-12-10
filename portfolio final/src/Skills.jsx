import React from "react";

const skills = [
  {
    title: "Software Development",
    number: "01",
    skills: [
      "ReactJS",
      "JavaScript",
      "Node.js",
      "Express",
      "Python",
      "MySQL",
      "REST API",
      "Tailwind CSS",
      "Git",
      "Postman",
      "HTML",
    ],
  },
  {
    title: "UI / UX Design",
    number: "02",
    skills: [
      "Figma",
      "Wireframing",
      "Prototyping",
      "Auto Layout",
      "Design Systems",
      "User Flows",
    ],
  },
  {
    title: "Creative Work",
    number: "03",
    skills: [
      "Canva",
      "Figma",
      "Video Editing",
      "Content Writing",
      "Visual Design",
    ],
  },
];

export default function Skills() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-14">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-blue-600">
            Skills
          </p>

          <h2 className="text-4xl font-semibold tracking-tight text-gray-900 md:text-5xl">
            What I work with.
          </h2>
        </div>

        {/* Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {skills.map((category) => (
            <div
              key={category.number}
              className="group rounded-2xl border border-blue-600 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-600 hover:shadow-lg"
            >
              {/* Number */}
            

              {/* Title */}
              <h3 className="mb-6 text-xl font-bold text-blue-600">
                {category.title}
              </h3>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-gray-200 px-3 py-1.5 text-sm text-gray-600 transition-colors duration-200 group-hover:border-blue-100 group-hover:bg-blue-50 group-hover:text-blue-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}