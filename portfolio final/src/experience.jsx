import React, { useEffect, useRef, useState } from "react";

const experiences = [
  {
    role: "Design Intern",
    company: "Pearl Lemon LLC",
    date: "Dec 2025 — Mar 2026",
    description:[
      "Collaborated with the design team of Pearl Lemon to design visual and UI assets for various clients",
      "Performed outreach for marketing campaign of LemTools",],
    color: "yellow",
    logo: "./pearl_lemon_group_logo.jpg",
  },
  {
    role: "Web Developer Intern",
    company: "Translabs Technologies",
    date: "Jun 2025 — Aug 2025",
    description:[
      "Implemented dynamic backend data filtering for migration workflows based on connection type and database scope Enhanced frontend performance and accuracy by replacing client-side filtering with optimized API queries, ensuring only relevant records are rendered",
      "Implemented conditional deletion logic for project records in a React-based admin dashboard, preventing deletion if associated database connections exist, and integrated user-friendly toast notifications using react-hot-toast",],
    color: "red",
    logo: "./images.jpg", 
  },
  {
    role: "Deputy Head",
    company: "Hashtag Jemtec",
    date: "Aug 2023 — Aug 2025",
    description:[
      "Designed the first ever hashtag website",
      "Lead and managed the Hashtag team and organized several coding events",
      "Organised the TroubleShoot ideathon at Microsoft Office Noida, raising over 50k in 40 days in sponsor money"],
    color: "black",
    logo: "./hashtag light bg.png",
  },
];

const colorStyles = {
  yellow: {
    card: "bg-[#F7D84A] text-black",
    dot: "bg-black border-black",
    tag: "bg-black text-white",
  },

  red: {
    card: "bg-[#E94B4B] text-white",
    dot: "bg-black border-black",
    tag: "bg-white text-black",
  },

  black: {
    card: "bg-[#171717] text-white",
    dot: "bg-black border-black",
    tag: "bg-[#F7D84A] text-black",
  },
};

function ExperienceCard({ experience, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.2,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const styles = colorStyles[experience.color];

  return (
    <div
      ref={ref}
      className={`
        relative flex w-full items-center
        transition-all duration-700 ease-out
        ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}
        ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-12 opacity-0"
        }
      `}
    >
      {/* Timeline dot */}
      <div
        className={`
          absolute left-[18px] top-1/2 z-20
          h-6 w-6 -translate-y-1/2
          rounded-full border-4
          md:left-1/2 md:-translate-x-1/2
          ${styles.dot}
        `}
      />

      {/* Experience Card */}
      <div
        className={`
          ml-12 w-full
          rounded-3xl p-6
          shadow-[8px_8px_0px_rgba(0,0,225)]
          transition-all duration-300
          hover:-translate-y-2
          hover:shadow-[12px_12px_0px_rgba(0,0,0,0.9)]
          md:ml-0 md:w-[calc(50%-48px)]
          ${styles.card}
        `}
      >
        {/* Date + Number */}
        <div className="mb-5 flex items-center justify-between">
          <span
            className={`
              rounded-full px-3 py-1
              text-xs font-bold uppercase tracking-wider
              ${styles.tag}
            `}
          >
            {experience.date}
          </span>

          <span className="text-2xl font-black opacity-30">
            0{index + 1}
          </span>
        </div>

        {/* Logo + Role */}
        <div className="flex items-start gap-5">
          {/* Logo */}
          <div className="flex h-20 w-20 shrink-0 items-start justify-start overflow-hidden rounded-2xl bg-white shadow-md">
            {experience.logo ? (
              <img
                src={experience.logo}
                alt={`${experience.company} logo`}
                className="h-full w-full object-contain object-left p-2"
              />
            ) : (
              <span className="text-2xl font-black text-black">
                {experience.company.charAt(0)}
              </span>
            )}
          </div>

          {/* Role */}
          <div>
            <h3 className="text-2xl font-black leading-tight md:text-3xl">
              {experience.role}
            </h3>

            <p className="mt-1 text-sm font-bold uppercase tracking-wider opacity-70">
              {experience.company}
            </p>
           <ul className="list-disc pl-5 space-y-2">
            {experience.description.map((item, index) => (
              <li key={index}>{item}</li>
                ))}
</ul>
          </div>
        </div>

        
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="
        relative overflow-hidden
       
        px-6 py-24
        md:px-12
        lg:px-20
      "
    >
      {/* Decorative background */}
    

      <div className="relative mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-20">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-blue-600">
            My journey
          </p>

          <h2 className="max-w-3xl text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">
            Things I've
            <br />
            <span className="text-blue-600">
              done so far.
            </span>
          </h2>

          
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical tree line */}
          <div
            className="
              absolute bottom-0 left-[29px] top-0
              w-[3px] bg-black
              md:left-1/2
              md:-translate-x-1/2
            "
          />

          {/* Experience items */}
          <div className="space-y-16 md:space-y-24">
            {experiences.map((experience, index) => (
              <ExperienceCard
                key={`${experience.company}-${experience.role}`}
                experience={experience}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Ending */}
        <div className="mt-24 flex justify-center">
         
        </div>

      </div>
    </section>
  );
}