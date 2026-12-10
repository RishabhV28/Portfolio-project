import React, { useState } from "react";
import PixelBlast from "./Pixelblast";
import CRTWarp from './CRTWarp';

/* ---------- Fonts & palette ---------- */
const DISPLAY = "MyDisplay"; // giant headings
const HAND =  "MyDisplay"; // sub-headings
const BODY = "Rokkitt"; // body copy

const fontCss = `
@import url('https://fonts.googleapis.com/css2?family=Sedgwick+Ave+Display&family=Just+Another+Hand&family=Lora:wght@400;500;700&display=swap');
html { scroll-behavior: smooth; }
@import url('https://fonts.googleapis.com/css2?family=Rokkitt:wght@0,100..900;1,100..900&display=swap');
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
@keyframes gridDrift {
  from { background-position: 0 0; }
  to   { background-position: 32px 32px; }
}
.grid-drift { animation: gridDrift 3s linear infinite; }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .grid-drift { animation: none; }
}
`;

/* ---------- Content ---------- */
const experience = [
  {
    title: "President at MME art Club",
    date: "Apr 2026 - Present",
    side: "left",
    bullets: [
      "Organised community screenings for movies at various art venues",
      "Created posters and marketed the events on Instagram and Fillum generating 15k rs in revenue and 200 people in attendance",
      "Managed Venue booking and event logistics",
      "Collaborated with various brands and companies for sponsorships and partners for various events",
    ],
  },
  {
    title: "Graphic Design Intern at Pearl Lemon LLC",
    date: "Dec 2025 - Mar 2026",
    side: "right",
    dateFirst: true,
    bullets: [
      "Designed creatives for various clients",
      "Collaborated with the Marketing Team to conduct creator outreach for LemTools",
    ],
  },
  {
    title: "Deputy Head at Hashtag Jemtec",
    date: "Aug 2024 - Aug 2025",
    side: "left",
    bullets: [
      "Wrote content and designed various creatives for event campaigns",
      "Organised a national level technical event at Microsoft Office Noida, raising over 50k in sponsorships and getting 10k participant applications",
    ],
  },
  {
    title: "Web Developer Intern at Translabs Technologies",
    date: "Jun 2025 - Aug 2025",
    side: "right",
    indent: true,
    dateFirst:true,
    bullets: [
      "Implemented dynamic backend data filtering for migration workflows based on connection type and database scope. Enhanced frontend performance and accuracy by replacing client-side filtering with optimized API queries, ensuring only relevant records are displayed",
      "Implemented conditional deletion logic for project records in a React-based admin dashboard, preventing deletion if associated database connections exist, and integrated user-friendly toast notifications using react-hot-toast",
    ],
  },
  {
    title: "Technical Team Member at Hashtag Jemtec",
    date: "Aug 2023 - Aug 2024",
    side: "left",
    bullets: [
      "Developed the first Full Stack website for Hashtag",
      "Organised multiple technical events related to programming, design and Innovation",
    ],
  },
];

const projects = [
  {
    title: "Caly",
    linkLabel: "Github",
    link: "https://github.com/RishabhV28/AI-Calendar-Web-app",
    tech: "React, Python, FastAPI, SQLite, LLM API",
    bullets: [
      "AI calendar assistant",
      "Built a full-stack scheduling assistant where users create, move, and delete calendar events by chatting in natural language, using LLM function calling (Groq API) to turn requests into validated service-layer operations.",
      "Designed a layered FastAPI backend (routes, services, models, schemas) with SQLAlchemy, and implemented Google OAuth 2.0 sign-in with JWT authentication and per-user data scoping so each user can only access their own events.",
      "Developed a React chat interface with a live agenda panel grouped by day that flags overlapping events.",
    ],
    images: ["/image 9.png", "/image 10.png"],
    framed: true,
  },
  {
    title: "The Hashtag Website",
    linkLabel: "Link",
    link: "https://hashtag-official.vercel.app/",
    tech: "React, Node, Javascript",
    bullets: [
      "Worked in a team of 4 students to build a full stack website for Hashtag Jemtec using MERN stack along with its UI UX design using Figma",
      "Resulted in the highest ever external interaction in the history of Hashtag (1000+ interactions)",
    ],
    images: ["/image 12hd.png", "/image 13.png"],
    framed: true,
  },
  {
    title: "MyAnimeList UI/UX case study",
    linkLabel: "Link",
    link: "https://www.behance.net/gallery/243452907/MyAnimeList-Redesign-(A-UIUX-Case-Study)",
    tech: "Figma, Excalidraw, Prototyping, Wireframing",
    bullets: [
      "Redesigned the User Interface and User experience for the MyAnimeList website, focused towards a more modern and minimalist approach",
      "Designed Low and High fidelity wireframes using Figma and Excalidraw",
    ],
    images: ["/image 14.png", "/image 15.png"],
    framed: true,
  },
];

const skills = [
  {
    title: "Web and AI development",
    text: "React, Node, Javascript, HTML, CSS, Python, FastAPI, Rest API, MySQL, LLM API, Git, Docker, Postman, Google Auth",
  },
  {
    title: "Graphic and UI UX Design",
    text: "Figma, Canva, Wireframing, Prototyping, Auto Layout, Excalidraw",
  },
  {
    title: "Video Editing",
    text: "Adobe Premiere Pro, Capcut, Instagram Edits",
  },
  {
    title: "Miscellaneous",
    text: "Content writing, Team Leadership, Outreach, Public Speaking",
  },
];

const certifications = [
  "Ai for software Developers - Deeplearning AI",
  "Ai prompting - Deeplearning AI",
  "Advanced Python - Linkedin Learning",
  "MongoDb - GeeksForGeeks",
];

/* ---------- Small building blocks ---------- */



function Shot({ src, alt, framed }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`aspect-[16/9] w-full overflow-hidden bg-[#1c1c28] ${
        framed ? "border-4 border-yellow-400" : "border border-white/20"
      }`}
    >
      {failed ? (
        <div
          className="flex h-full w-full items-center justify-center text-2xl text-yellow-400/60"
          style={{ fontFamily: HAND }}
        >
          add {alt} screenshot
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}

function Bullets({ items, className = "", size = "text-3xl leading-8" }) {
  return (
    <ul className={`space-y-2 ${size} text-yellow-400 ${className}`} style={{ fontFamily: BODY }}>
      {items.map((b) => (
        <li key={b} className="flex gap-2">
          <span aria-hidden="true">•</span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionTitle({ children, id }) {
  return (
    <h2
      id={id}
      className="mb-8 text-7xl leading-none text-yellow-400 sm:text-8xl md:text-[12rem]"
      style={{ fontFamily: DISPLAY }}
    >
      {children}
    </h2>
  );
}

function ExperienceItem({ job }) {
  const right = job.side === "right";

  const dateEl = (
    <span
      className="whitespace-nowrap text-2xl text-yellow-400 sm:text-2xl"
      style={{ fontFamily: HAND }}
    >
      {job.date}
    </span>
  );

  return (
    <article className="mb-14">
      {/* Heading: full width, no wrapping on desktop */}
      <div
        className={`mb-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 md:flex-nowrap ${
          right ? "md:justify-end" : ""
        }`}
      >
        {job.dateFirst && dateEl}
        <h3
          className="text-4xl leading-none text-yellow-400 md:whitespace-nowrap md:text-[clamp(2.5rem,5vw,4rem)]"
          style={{ fontFamily: HAND }}
        >
          {job.title}
        </h3>
        {!job.dateFirst && dateEl}
      </div>

      {/* Bullets keep the narrower column */}
      <div
        className={
          right
            ? job.indent
              ? "md:ml-auto md:w-[100%]"
              : "md:ml-auto md:w-[70%]"
            : "md:w-[50%]"
        }
      >
        <Bullets
          items={job.bullets}
          size="text-3xl leading-8"
          className={right && job.indent ? "md:ml-[32%]" : ""}
        />
      </div>
    </article>
  );
}


function ProjectItem({ project }) {
  return (
    <article className="mb-16">
      <div className="flex flex-wrap items-baseline gap-3">
        <h3 className="text-6xl text-yellow-400 sm:text-7xl" style={{ fontFamily: HAND }}>
          {project.title}
        </h3>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-lg text-yellow-400/70 underline-offset-4 hover:text-yellow-300 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400"
          style={{ fontFamily: BODY }}
        >
          ({project.linkLabel})
        </a>
      </div>
      <p className="mb-4 mt-1 text-2xl text-yellow-400/60" style={{ fontFamily: HAND }}>
        {project.tech}
      </p>
      <Bullets
          items={project.bullets}
          size="text-3xl leading-8"
          className={''}
        />
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {project.images.map((src, i) => (
          <Shot key={src} src={src} alt={`${project.title} ${i + 1}`} framed={project.framed} />
        ))}
      </div>
    </article>
  );
}

/* ---------- Page ---------- */
export default function Portfolio() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#13131c] text-yellow-400">
      

      <style>{fontCss}</style>
      <div
  aria-hidden="true"
  className="grid-drift pointer-events-none fixed inset-0 z-0 bg-[#13131c]"
  style={{
    backgroundImage: `
      linear-gradient(to right, rgba(250, 204, 21, 0.09) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(250, 204, 21, 0.09) 1px, transparent 1px)
    `,
    backgroundSize: "32px 32px",
  }}
/>

   <div className="relative z-10">   {/* Hero */}
      <header className=" overflow-hidden">
  <h1
    className="whitespace-nowrap text-center text-[24.5vw] leading-[1] text-yellow-400 [word-spacing:-0.67em]"
    style={{ fontFamily: DISPLAY }}
  >
    Rishabh V erma
  </h1>

  {/* Pulled up slightly so the photo overlaps the bottom of the name */}
  <div className="relative -mt-[19.5vw] flex items-end justify-between">
    <img
      src="/Group 1.png"
      alt="Rishabh Verma"
      className="relative z-10 block h-[51.5vw] w-auto shrink-0 object-contain object-bottom"
    />

    <p
      className="max-w-[57vw] pb-[9.5vw] pr-[1.5vw] text-right text-[clamp(14px,2.4vw,40px)] font-bold leading-[1.45] text-yellow-400"
      style={{ fontFamily: BODY }}
    >
      Hi, I'm a developer, designer and a creative individual currently
      based in Delhi focused on making everything I can think about.
    </p>
  </div>
</header>

      <main className="mx-auto max-w-8xl px-5 sm:px-8">
        {/* Experience */}
        <SectionTitle id="experience">Experience</SectionTitle>
        <section className="pb-3 pt-16 sm:pt-4" aria-label="Experience">
          {experience.map((job) => (
            <ExperienceItem key={job.title} job={job} />
          ))}
        </section>

        {/* Projects */}
        <section className="pt-0" aria-labelledby="projects">
          <SectionTitle id="projects">Projects</SectionTitle>
          {projects.map((p) => (
            <ProjectItem key={p.title} project={p} />
          ))}

          {/* Troubleshoot ideathon */}
          <article className="mb-16">
            <h3 className="text-5xl leading-tight text-yellow-400 sm:text-6xl" style={{ fontFamily: HAND }}>
              Troubleshoot Ideathon at Microsoft office Noida
            </h3>
            <p className="mb-4 mt-1 text-2xl text-yellow-400/60" style={{ fontFamily: HAND }}>
              Coordination, Outreach, Social Media Marketing, Leadership, Graphic Design
            </p>
            <Bullets
              className="mb-6 max-w-6xl"
              items={[
                "A national Level Ideathon",
                "Lead the whole event campaign from inception to doing. Generating maximum interaction and traffic in the history of Hashtag Jemtec (1000+ followers)",
                "Raised over 50k rupees in just 40 days for the sponsorship campaign.",
                "Designed posters, certificates, ID cards and more",
              ]}
            />
            <div className="grid gap-6 sm:grid-cols-2">
              <Shot src="/image 16b.png" alt="Ideathon poster" framed />
              <Shot src="/image 17b.png" alt="Ideathon team" framed />
            </div>
          </article>

          {/* Hackathons */}
          <article className="mb-16">
            <h3 className="mb-4 text-5xl text-yellow-400 sm:text-6xl" style={{ fontFamily: HAND }}>
              Hackathon Participation
            </h3>
            <Bullets
              className="mb-6 max-w-6xl"
              items={[
                "Participated in multiple national level hackathons as the team leader",
                "Achieved top 20/700 in AceHack 4.0, Rajasthan's Biggest Hackathon",
                "Guided students as an official mentor at Hacktivate 2.0",
              ]}
            />
            <div className="grid gap-6 sm:grid-cols-2">
             
            </div>
          </article>

          {/* Instagram */}
          <article className="mb-8">
            <h3 className="mb-2 text-5xl text-yellow-400 sm:text-6xl" style={{ fontFamily: HAND }}>
              @rishabhgoesaround
            </h3>
            <p className="mb-3 text-2xl text-yellow-400/60" style={{ fontFamily: HAND }}>
              Adobe Premiere Pro, Capcut, Social Media
            </p>
            <Bullets items={["Created and posted instagram reels averaging 1000+ views about delhi tourism"]} />
          </article>
        </section>

        {/* Skills */}
        <section className="pt-10" aria-labelledby="skills">
          <SectionTitle id="skills">Skills</SectionTitle>
          {skills.map((s) => (
            <div key={s.title} className="mb-8">
              <h3 className=" pb-5 text-4xl text-yellow-400 sm:text-5xl" style={{ fontFamily: HAND }}>
                {s.title}
              </h3>
              <p className="mt-2 max-w-3=5xl text-[2rem] leading-6 text-yellow-400" style={{ fontFamily: BODY }}>
                {s.text}
              </p>
            </div>
          ))}
        </section>

        {/* Education */}
        <section className="pt-10" aria-labelledby="education">
          <SectionTitle id="education">Education</SectionTitle>
          <h3 className="pb-5 text-4xl text-yellow-400 sm:text-5xl" style={{ fontFamily: HAND }}>
            Bachelors in Technology, Computer Science Engineering
          </h3>
          <p className="pb-4 mt-1 text-[10rem]text-yellow-400/60" style={{ fontFamily: HAND }}>
            2022-2026
          </p>
          <p className="mt-2 max-w-8xl text-[2rem] leading-6 text-yellow-400" style={{ fontFamily: BODY }}>
            JIMS Engineering Management and Technical Campus, Guru Gobind Singh Indraprastha University
          </p>

          <h3 className="mb-3 mt-12 text-4xl text-yellow-400 sm:text-5xl" style={{ fontFamily: HAND }}>
            Certifications
          </h3>
          <Bullets items={certifications} />
        </section>

        {/* Contact */}
        <section id="contact" className="py-24">
           <SectionTitle id="education">Contact</SectionTitle>
          
          <div className="pt-10 mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[2rem]" style={{ fontFamily: HAND }}>
            <a
              href="mailto:rishabhv2806@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-400 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400"
            >
              rishabhv2806@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/rishabh-verma-9a4997262/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-400 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/RishabhV28"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-400 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400"
            >
              GitHub
            </a>
            <a
              href="https://www.behance.net/Rishabh-Verma"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-400 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400"
            >
              Behance
            </a>
          </div>
        </section>
      </main>
    </div>
    </div>
  );
}