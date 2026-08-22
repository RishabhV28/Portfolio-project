import React from 'react';
import { FaLinkedin, FaBehance, FaGithub } from "react-icons/fa";
import './index.css';

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full px-5 py-5 sm:px-8">

      <div className="flex items-center justify-between bg-white">

        {/* Logo / Name */}
        <a
          href="#"
          className="text-xl sm:text-2xl font-extrabold text-blue-600 tracking-tight"
        >
          Rishabh Verma
        </a>

        {/* Navigation */}
        <div className="flex items-center gap-4 sm:gap-6 md:gap-8">

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/rishabh-verma-9a4997262/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-xl sm:text-2xl md:text-3xl transition-all hover:scale-110 hover:-translate-y-1"
          >
            <FaLinkedin />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/RishabhV28"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-xl sm:text-2xl md:text-3xl transition-all hover:scale-110 hover:-translate-y-1"
          >
            <FaGithub />
          </a>

          {/* Behance */}
          <a
            href="https://www.behance.net/Rishabh-Verma"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Behance"
            className="text-xl sm:text-2xl md:text-3xl transition-all hover:scale-110 hover:-translate-y-1"
          >
            <FaBehance />
          </a>

          {/* Contact */}
          <a
            href="#contact"
            className="
              px-3 py-2
              sm:px-4 sm:py-2
              text-sm sm:text-base
              text-white
              bg-blue-600
              rounded-lg
              font-bold
              transition-all
              hover:bg-blue-700
              hover:-translate-y-1
            "
          >
            Contact
          </a>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;