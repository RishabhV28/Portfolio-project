import React, { useState,useEffect,useRef } from "react";
import { Reveal } from "@awesome-reveal/react";
/* ---------- Fonts & palette ---------- */
const DISPLAY = "'MyDisplay', cursive"; // giant headings
const HAND = "'MyDisplay', cursive"; // sub-headings
const BODY = "'Rokkitt', serif"; // body copy

// @import rules must come first in a stylesheet, otherwise they are ignored.
const fontCss = `
@import url('https://fonts.googleapis.com/css2?family=Rokkitt:wght@100..900&display=swap');

html {
  scroll-behavior: smooth;
  scrollbar-gutter: stable;
}

/* ---------- Background grid ---------- */
@keyframes gridDrift {
  from { background-position: 0 0; }
  to   { background-position: 32px 32px; }
}
.grid-drift { animation: gridDrift 2s linear infinite; }
.intro-active .grid-drift { animation-play-state: paused; }

/* ---------- Intro ---------- */

/* Hidden until the intro starts, then it all runs on one timeline */

@keyframes splitUp   { to { transform: translateY(-100%); } }
@keyframes splitDown { to { transform: translateY(100%); } }

.intro-text {
  animation: introIn 300ms ease-out both;
}
.half-top {
  animation: splitUp 700ms cubic-bezier(0.65, 0, 0.35, 1) 600ms both;
}
.half-bottom {
  animation: splitDown 700ms cubic-bezier(0.65, 0, 0.35, 1) 600ms both;
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .grid-drift { animation: none; }
}
`;

// Small on phones, bigger as the screen grows
const BULLET_SIZE =
  "text-base leading-7 sm:text-xl sm:leading-8 lg:text-3xl lg:leading-9";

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
    dateFirst: true,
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
function CursorDot() {
  const dot = useRef(null);

  useEffect(() => {
    // Only on devices with a real mouse, and not for reduced motion
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce || !dot.current) return;

    const el = dot.current;
    let x = -100, y = -100;   // mouse position
    let cx = -100, cy = -100; // dot position (trails the mouse)
    let scale = 1, targetScale = 1;
    let raf;

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      el.style.opacity = "1";
      const interactive = e.target.closest("a, button, [role='button']");
      targetScale = interactive ? 3 : 1;
    };
    const onLeave = () => (el.style.opacity = "0");

    const tick = () => {
      cx += (x - cx) * 0.2; // 0.2 = how tightly it follows (higher = tighter)
      cy += (y - cy) * 0.2;
      scale += (targetScale - scale) * 0.2;
      el.style.transform = `translate3d(${cx - 8}px, ${cy - 8}px, 0) scale(${scale})`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[200] hidden h-4 w-4 rounded-full bg-yellow-400 opacity-0 mix-blend-difference [@media(hover:hover)_and_(pointer:fine)]:block"
    />
  );
}

function IntroName({ pos }) {
  return (
    <div className={`absolute left-0 flex h-[100svh] w-full items-center justify-center ${pos}`}>
      <span
        className="whitespace-nowrap text-[24.5vw] leading-none text-[#13131c] [word-spacing:-0.67em]"
        style={{ fontFamily: DISPLAY }}
      >
        Rishabh V erma
      </span>
    </div>
  );
}

function Intro() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
  if (gone) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setGone(true);
    return;
  }

  const root = document.documentElement;
  root.classList.add("intro-active"); // pauses the grid
  document.body.style.overflow = "hidden";

  // Safety net: if the animation event never fires, unlock after 5s
  const safety = setTimeout(() => setGone(true), 5000);

  return () => {
    clearTimeout(safety);
    root.classList.remove("intro-active");
    document.body.style.overflow = "";
  };
}, [gone]);

  if (gone) return null;

  const half =
    "fixed left-0 z-[100] h-[50svh] w-full transform-gpu overflow-hidden bg-[#e6c13d] will-change-transform";

  return (
    <div aria-hidden="true">
      <div className={`${half} half-top top-0`}>
        <IntroName pos="top-0" />
      </div>
      <div
        className={`${half} half-bottom bottom-0`}
        onAnimationEnd={(e) => {
          if (e.animationName === "splitDown") setGone(true);
        }}
      >
        <IntroName pos="bottom-0" />
      </div>
    </div>
  );
}
function Shot({ src, alt, framed }) {
  
  const [failed, setFailed] = useState(false);
  return (
    <Reveal from="left">
    <div
      className={`aspect-[16/9] w-full overflow-hidden bg-[#1c1c28] ${
        framed ? "border-2 border-yellow-400 sm:border-4" : "border border-white/20"
      }`}
    >
      {failed ? (
        <div
          className="flex h-full w-full items-center justify-center text-xl text-yellow-400 sm:text-2xl"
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
    </Reveal>
  );
}

function Bullets({ items, className = "", size = BULLET_SIZE }) {
  return (
    <ul className={`space-y-2 ${size} text-yellow-400 ${className}`} style={{ fontFamily: BODY }}>
      {items.map((b) => (
        <li key={b} className="flex gap-2">
          <span aria-hidden="true">•</span>
          <span className="min-w-0 break-words">{b}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionTitle({ children, id,color='text-yellow-400' }) {
  return (
     <Reveal from="left">
    <h2
      id={id}
      className="mb-6 text-[clamp(3.5rem,15vw,12rem)] leading-none text-yellow-400 sm:mb-8"
      style={{ fontFamily: DISPLAY }}
    >
      {children}
    </h2>
     </Reveal>
  );
}

function ExperienceItem({ job }) {

  const right = job.side === "right";

  const dateEl = (
    <span
      className="whitespace-nowrap text-xl text-yellow-400 sm:text-2xl"
      style={{ fontFamily: HAND }}
    >
      {job.date}
    </span>
  );

  return (
     <Reveal from="left">
    <article className="mb-12 sm:mb-14">
      {/* Heading: wraps on phones and tablets, one line on large screens */}
      <div
        className={`mb-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 lg:flex-nowrap ${
          right ? "lg:justify-end" : ""
        }`}
      >
        {job.dateFirst && dateEl}
        <h3
          className="break-words text-3xl leading-none text-yellow-400 sm:text-4xl lg:whitespace-nowrap lg:text-[clamp(2.5rem,4vw,4rem)]"
          style={{ fontFamily: HAND }}
        >
          {job.title}
        </h3>
        {!job.dateFirst && dateEl}
      </div>

      {/* Bullets keep a narrower column on large screens only */}
      <div
        className={
          right
            ? job.indent
              ? "lg:ml-auto lg:w-full"
              : "lg:ml-auto lg:w-[70%]"
            : "lg:w-[60%]"
        }
      >
        <Bullets items={job.bullets} className={right && job.indent ? "lg:ml-[32%]" : ""} />
      </div>
    </article>
    </Reveal>
  );
}

function ProjectItem({ project }) {
  return (
    <article className="mb-14 sm:mb-16">
      <div className="flex flex-wrap items-baseline gap-3">
        <h3
          className="break-words text-4xl text-yellow-400 sm:text-6xl lg:text-7xl"
          style={{ fontFamily: HAND }}
        >
          {project.title}
        </h3>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 text-lg text-yellow-400 underline-offset-4 hover:text-yellow-300 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400"
          style={{ fontFamily: BODY }}
        >
          ({project.linkLabel})
        </a>
      </div>
      <p className="mb-4 mt-1 text-xl text-yellow-400 sm:text-2xl" style={{ fontFamily: HAND }}>
        {project.tech}
      </p>
      <Bullets items={project.bullets} />
      <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2">
        {project.images.map((src, i) => (
          <Shot key={src} src={src} alt={`${project.title} ${i + 1}`} framed={project.framed} />
        ))}
      </div>
    </article>
  );
}

const linkClass =
  "py-1 text-yellow-400 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400";

const darkLink =
  "py-1 text-[#13131c] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#13131c]";
/* ---------- Page ---------- */


export default function Portfolio() {
  return (
    
    <div className="min-h-screen overflow-x-hidden bg-[#13131c] text-yellow-400">
      <style>{fontCss}</style>
      <CursorDot />
        <Intro />
      {/* Background grid */}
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
      <div className="relative z-10">
        {/* Hero (everything sized in vw so it scales with the screen) */}
        <header className="overflow-hidden">
          <h1
            className="whitespace-nowrap text-center text-[24.5vw] leading-[1] text-yellow-400 [word-spacing:-0.67em]"
            style={{ fontFamily: DISPLAY }}
          >
            Rishabh V erma
          </h1>

          {/* Pulled up so the photo overlaps the bottom of the name */}
          <div className="relative -mt-[19.5vw] flex items-end justify-between">
            <img
              src="/Group 1.webp"
              alt="Rishabh Verma"
              className="relative z-10 block h-[51.5vw] w-auto shrink-0 object-contain object-bottom"
            />

            <p
              className="max-w-[52vw] pb-[6vw] pr-[3vw] text-right text-[clamp(11px,2.4vw,40px)] font-bold leading-[1.4] text-yellow-400 sm:max-w-[57vw] sm:pb-[9.5vw] sm:pr-[1.5vw] sm:leading-[1.45]"
              style={{ fontFamily: BODY }}
            >
              Hi, I'm a developer, designer and a creative individual currently
              based in Delhi focused on making everything I can think about. 
            </p>
          </div>
        </header>
        
        <main className="mx-auto max-w-[90rem] px-5 sm:px-8">
          {/* Experience */}
          <SectionTitle id="experience">Experience</SectionTitle>
          <section className="pb-3 pt-6 sm:pt-4" aria-labelledby="experience">
            {experience.map((job) => (
              <ExperienceItem key={job.title} job={job} />
            ))}
          </section>

          {/* Projects */}
          <section className="pt-0" aria-labelledby="projects">
            <SectionTitle id="projects">Projects</SectionTitle>
            {projects.map((p) => (
               <Reveal key={p.title} from="left">
              <ProjectItem key={p.title} project={p} />
              </Reveal>

            ))}

            {/* Troubleshoot ideathon */}
            <Reveal from="left">
            <article className="mb-14 sm:mb-16">
              
              <h3
                className="break-words text-4xl leading-tight text-yellow-400 sm:text-5xl lg:text-6xl"
                style={{ fontFamily: HAND }}
              >
                Troubleshoot Ideathon at Microsoft office Noida
              </h3>
              <p className="mb-4 mt-1 text-xl text-yellow-400 sm:text-2xl" style={{ fontFamily: HAND }}>
                Coordination, Outreach, Social Media Marketing, Leadership, Graphic Design
              </p>
              <Bullets
                className="max-w-6xl"
                items={[
                  "A national Level Ideathon",
                  "Lead the whole event campaign from inception to doing. Generating maximum interaction and traffic in the history of Hashtag Jemtec (1000+ followers)",
                  "Raised over 50k rupees in just 40 days for the sponsorship campaign.",
                  "Designed posters, certificates, ID cards and more",
                ]}
              />
              <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2">
                <Shot src="/image 16b.png" alt="Ideathon poster" framed />
                <Shot src="/image 17b.png" alt="Ideathon team" framed />
              </div>
             
            </article>
             </Reveal>

            {/* Hackathons */}
             <Reveal from="left">
            <article className="mb-14 sm:mb-16">
              <h3
                className="mb-4 break-words text-4xl text-yellow-400 sm:text-5xl lg:text-6xl"
                style={{ fontFamily: HAND }}
              >
                Hackathon Participation
              </h3>
              <Bullets
                className="max-w-6xl"
                items={[
                  "Participated in multiple national level hackathons as the team leader",
                  "Achieved top 20/700 in AceHack 4.0, Rajasthan's Biggest Hackathon",
                  "Guided students as an official mentor at Hacktivate 2.0",
                ]}
              />
              {/* Add your two <Shot /> images here inside a grid:
              <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2">
                <Shot src="/your-image.png" alt="Hackathon 1" framed />
                <Shot src="/your-image-2.png" alt="Hackathon 2" framed />
              </div> */}
            </article>
            </Reveal>

            {/* Instagram */}
            <Reveal from="left">
            <article className="mb-8">
              <h3
                className="mb-2 break-words text-4xl text-yellow-400 sm:text-5xl lg:text-6xl"
                style={{ fontFamily: HAND }}
              >
                @rishabhgoesaround
              </h3>
              <p className="mb-3 text-xl text-yellow-400 sm:text-2xl" style={{ fontFamily: HAND }}>
                Adobe Premiere Pro, Capcut, Social Media
              </p>
              <Bullets items={["Created and posted instagram reels averaging 1000+ views about delhi tourism"]} />
            </article>
            </Reveal>
          </section>

          {/* Skills */}
          <section className="pt-10" aria-labelledby="skills">
            <SectionTitle id="skills">Skills</SectionTitle>
            {skills.map((s) => (
              <Reveal from="left">
              <div key={s.title} className="mb-8">
                <h3
                  className="break-words pb-3 text-3xl text-yellow-400 sm:pb-5 sm:text-5xl"
                  style={{ fontFamily: HAND }}
                >
                  {s.title}
                </h3>
                <p
                  className="mt-2 max-w-5xl text-lg leading-7 text-yellow-400 sm:text-2xl sm:leading-9 lg:text-[2rem] lg:leading-10"
                  style={{ fontFamily: BODY }}
                >
                  {s.text}
                </p>
              </div>
              </Reveal>
            ))}
          </section>

          {/* Education */}
          <section className="pt-10" aria-labelledby="education">
            
            <SectionTitle id="education">Education</SectionTitle>
            <Reveal from="left">
            <h3
              className="break-words pb-3 text-3xl text-yellow-400 sm:pb-5 sm:text-5xl"
              style={{ fontFamily: HAND }}
            >
              Bachelors in Technology, Computer Science Engineering
            </h3>
            <p className="mt-1 pb-4 text-3xl text-yellow-400 sm:text-4xl" style={{ fontFamily: HAND }}>
              2022-2026
            </p>
            <p
              className="mt-2 max-w-5xl text-lg leading-7 text-yellow-400 sm:text-2xl sm:leading-9 lg:text-[2rem] lg:leading-10"
              style={{ fontFamily: BODY }}
            >
              JIMS Engineering Management and Technical Campus, Guru Gobind Singh Indraprastha University
            </p>

            <h3
              className="mb-3 mt-10 text-3xl text-yellow-400 sm:mt-12 sm:text-5xl"
              style={{ fontFamily: HAND }}
            >
              Certifications
            </h3>
            

            <Bullets items={certifications} />
            </Reveal>
          </section>

          {/* Contact */}
          <section
  id="contact"
  className="mb-16 mt-4 rounded-3xl text-yellow-400 sm:mb-24 sm:mt-6 sm:px-12 "
  aria-labelledby="contact-title"
>
  <SectionTitle id="contact-title" color="text-[#1d4ed8]">Contact</SectionTitle>
  
  <div
    className="mt-5 flex flex-col gap-x-8 gap-y-2 pt-6 text-2xl sm:flex-row sm:flex-wrap sm:pt-10 sm:text-[2rem]"
    style={{ fontFamily: HAND }}
  >
    <a href="mailto:rishabhv2806@gmail.com" className={`break-all ${linkClass}`}>
      rishabhv2806@gmail.com
    </a>
    <a href="https://www.linkedin.com/in/rishabh-verma-9a4997262/" target="_blank" rel="noopener noreferrer" className={linkClass}>
      LinkedIn
    </a>
    <a href="https://github.com/RishabhV28" target="_blank" rel="noopener noreferrer" className={linkClass}>
      GitHub
    </a>
    <a href="https://www.behance.net/Rishabh-Verma" target="_blank" rel="noopener noreferrer" className={linkClass}>
      Behance
    </a>
  </div>
  
</section>
        </main>
        
      </div>
      
    </div>
    
  );
}