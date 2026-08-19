import React from "react";

const experiences = [
     {
    company: "Pearl Lemon Group",
    role: "Graphic Design Intern",
    period: "Dec 2025 - Mar 2026",
    color:'bg-yellow-400',
    logo:"./pearl_lemon_group_logo.jpg"
    
  },
  {
    company: "Translab.io",
    role: "Web Development Intern",
    period: "June 2025 — August 2025",
    color:'bg-red-400',
    logo:'./images.jpg'
  },
  {
    company: "Hashtag Jemtec",
    role: "Deputy Head",
    period: "August 2023 — September 2025",
    color:'bg-black'
    
  },
];

function Experience() {
  return (
     <section id="experience" className="px-8 py-24">
      <h2 className="mb-24 text-center text-4xl font-bold">
        Experience
      </h2>

      <div className="relative mx-auto max-w-5xl">

        {/* Vertical line */}
        <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-black" />

        {experiences.map((experience, index) => {
          const isRight = index % 2 === 0;

          return (
            <div
              key={experience.company}
              className="relative mb-24 flex min-h-[140px] items-center"
            >

              {/* Experience */}
              <div
                className={`w-1/2 ${
                  isRight
                    ? "ml-auto pl-16"
                    : "pr-16 text-right"
                }`}
              >
                <div
                  className={`${experience.color} inline-block rounded-xl p-6 ${
                    experience.color === "bg-black"
                      ? "text-white"
                      : "text-black"
                  }`}
                >
                  <p className="mb-2 text-sm opacity-70">
                    {experience.period}
                  </p>

                  <h3 className="text-xl font-bold">
                    {experience.company}
                  </h3>

                  <p className="mt-1 text-sm">
                    {experience.role}
                  </p>
                  <img className="w-24 h-24 rounded-lg object-cover"src={experience.logo} alt="" />
                </div>
              </div>

              {/* Horizontal branch */}
              <div
                className={`absolute top-1/2 h-[2px] w-16 bg-black ${
                  isRight
                    ? "left-1/2"
                    : "right-1/2"
                }`}
              />

              {/* Circle */}
              <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-black bg-white" />

            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Experience;