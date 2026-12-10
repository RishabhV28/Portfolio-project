import { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiExternalLink } from "react-icons/fi";

const projects = [
  {
    title: "Caly",
    description:
      "An AI-based full stack calendar assistant where users create, move, and delete calendar events by chatting in natural language, using LLM function calling (Groq API) to turn requests into validated service-layer operations.",
    image: "/projects/peerbud.png",
    link: "https://github.com/RishabhV28/AI-Calendar-Web-app",
    tech: ["React", "Python", "FastAPI", "LLM API"],
  },
  {
    title: "The Hashtag Website",
    description:
      "The first ever full stack website of Hashtag Jemtec, showcasing events and team.",
    image: "/projects/resume-analyzer.png",
    link: "https://hashtag-official.vercel.app/",
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "MyAnimeList UI/UX Case Study",
    description:
      "Redesigned the user interface and user experience for the MyAnimeList website, focused on a more modern and minimalist approach.",
    image: "/projects/movie.png",
    link: "https://www.behance.net/gallery/243452907/MyAnimeList-Redesign-(A-UIUX-Case-Study)",
    tech: ["Figma", "Excalidraw", "Wireframing", "Prototyping"],
  },
];

export default function ProjectCarousel() {
  const [current, setCurrent] = useState(0);

  const nextProject = () => setCurrent((prev) => (prev + 1) % projects.length);
  const previousProject = () =>
    setCurrent((prev) => (prev - 1 + projects.length) % projects.length);

  const project = projects[current];

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-blue-50/40 to-white px-6 py-24">
      {/* Decorative blurred blobs */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
              Selected Work
            </p>
            <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
              Projects
            </h2>
          </div>

          {/* Big counter */}
          <p className="hidden select-none text-6xl font-black text-blue-100 sm:block">
            {String(current + 1).padStart(2, "0")}
            <span className="text-3xl text-gray-300">
              /{String(projects.length).padStart(2, "0")}
            </span>
          </p>
        </div>

        {/* Card (key re-triggers the fade animation on change) */}
        <div
          key={current}
          className="animate-fadeIn overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-2xl shadow-blue-900/10"
        >
          <div className="grid md:h-[480px] md:grid-cols-2">
            {/* Screenshot side */}
            <div className="flex h-72 items-center justify-center bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 p-6 md:h-full md:p-10">
              <div className="w-full overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/10 transition-transform duration-500 hover:scale-[1.02]">
                {/* Fake browser bar */}
                <div className="flex items-center gap-1.5 border-b border-gray-200 bg-gray-50 px-3 py-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                </div>

                <img
                  src={project.image}
                  alt={project.title}
                  className="h-48 w-full object-cover md:h-64"
                />
              </div>
            </div>

            {/* Content side */}
            <div className="flex h-[400px] flex-col p-8 md:h-full md:p-12">
              <p className="mb-3 text-sm font-semibold text-blue-600 sm:hidden">
                {String(current + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </p>

              <h3 className="mb-4 line-clamp-2 text-3xl font-bold text-gray-900">
                {project.title}
              </h3>

              <p className="mb-6 line-clamp-4 leading-7 text-gray-600">
                {project.description}
              </p>

              {/* Tech stack */}
              <div className="mb-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              {/* Link pinned to the bottom so every card lines up */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-auto flex w-fit items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                View Project
                <FiExternalLink
                  size={17}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          {/* Dots */}
          <div className="flex gap-2">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                aria-label={`Go to project ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === current
                    ? "w-8 bg-blue-600"
                    : "w-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex gap-3">
            <button
              onClick={previousProject}
              aria-label="Previous project"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
            >
              <FiArrowLeft size={20} />
            </button>
            <button
              onClick={nextProject}
              aria-label="Next project"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
            >
              <FiArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}