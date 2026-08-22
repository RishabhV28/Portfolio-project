import React, { useState } from "react";

const projects = [
  {
    name: "PeerBud",
    description:
      "A collaborative platform that helps students connect, communicate and work together on projects.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    image: "/projects/peerbud.png",
    link: "https://github.com/yourusername/peerbud",
  },
  {
    name: "Resume Analyzer",
    description:
      "An AI-powered resume analyzer that evaluates resumes and provides feedback using Google's Gemini API.",
    tech: ["React", "Gemini API", "Node.js", "Tailwind"],
    image: "/projects/resume-analyzer.png",
    link: "https://your-project-link.com",
  },
  {
    name: "RecommendMeAFilm",
    description:
      "A movie recommendation platform using Letterboxd data and the OMDb API.",
    tech: ["React", "OMDb API", "JavaScript"],
    image: "/projects/recommend-me-a-film.png",
    link: "https://your-project-link.com",
  },
  {
    name: "Parker UI",
    description:
      "A modern interface designed with a focus on clean visuals and intuitive interactions.",
    tech: ["React", "Tailwind", "Figma"],
    image: "/projects/parker.png",
    link: "https://your-project-link.com",
  },
];

function Projects() {
  const [current, setCurrent] = useState(0);

  const nextProject = () => {
    setCurrent((prev) =>
      prev + 2 >= projects.length ? 0 : prev + 2
    );
  };

  const previousProject = () => {
    setCurrent((prev) =>
      prev - 2 < 0 ? Math.max(projects.length - 2, 0) : prev - 2
    );
  };

  const visibleProjects = [
    projects[current],
    projects[(current + 1) % projects.length],
  ];

  return (
    <section
      id="projects"
      className="bg-blue-600 px-6 py-16 text-white"
    >
      {/* Heading */}
      <div className="mx-auto mb-8 max-w-5xl">
        <p className="mb-1 text-xs uppercase tracking-[0.3em] text-gray-500">
          My Work
        </p>

        <h2 className="text-4xl font-bold">
          Projects
        </h2>
      </div>

      {/* Cards */}
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
        {visibleProjects.map((project, index) => (
          <div
            key={`${project.name}-${index}`}
            className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] shadow-xl transition duration-300 hover:-translate-y-1"
          >
            {/* Screenshot */}
            <div className="relative h-[190px] overflow-hidden bg-gray-900">
              <img
                src={project.image}
                alt={`${project.name} screenshot`}
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />

              <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] backdrop-blur-md">
                {String(current + index + 1).padStart(2, "0")}
              </span>
            </div>

            {/* Content */}
            <div className="p-5">
              {/* Name + Link */}
              <div className="mb-2 flex items-center justify-between gap-3">
                <h3 className="text-xl font-semibold">
                  {project.name}
                </h3>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-xs text-gray-400 transition hover:text-white"
                >
                  View ↗
                </a>
              </div>

              {/* Description */}
              <p className="mb-4 line-clamp-2 text-xs leading-5 text-gray-400">
                {project.description}
              </p>

              {/* Tech */}
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] text-gray-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="mx-auto mt-6 flex max-w-5xl items-center justify-between">

        {/* Dots */}
        <div className="flex gap-2">
          {Array.from({
            length: Math.ceil(projects.length / 2),
          }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index * 2)}
              className={`h-1.5 rounded-full transition-all ${
                Math.floor(current / 2) === index
                  ? "w-6 bg-white"
                  : "w-1.5 bg-white/30"
              }`}
            />
          ))}
        </div>

        {/* Arrows */}
        <div className="flex gap-2">
          <button
            onClick={previousProject}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-xs transition hover:bg-white hover:text-black"
          >
            ←
          </button>

          <button
            onClick={nextProject}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-xs transition hover:bg-white hover:text-black"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}

export default Projects;