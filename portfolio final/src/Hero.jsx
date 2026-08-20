import React from 'react'
import Reveal from './Reveal';

function Hero() {
  return (
    <section className="min-h-screen flex items-center px-8 md:px-16 lg:px-24">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT — IMAGE */}
        <div className="flex justify-center md:justify-start">
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">

            {/* Image goes here */}
            <div className="w-full h-full rounded-3xl bg-gray-100 border border-gray-200 flex items-center justify-center">
              <span className="text-gray-400 text-sm">
                Your Image
              </span>
            
            </div>
          

            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-2xl bg-blue-600 -z-10" />

          </div>
          
        </div>
       


        {/* RIGHT — INTRODUCTION */}
        <div className="space-y-6">

          <p className="text-blue-600 font-semibold tracking-widest uppercase text-sm">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-blue-600">
            Rishabh
           
          </h1>

          <h2 className="text-xl md:text-2xl font-semibold text-gray-600">
            Developer, Designer and a Creative
          </h2>

          <p className="text-gray-500 text-base md:text-lg leading-relaxed max-w-xl">
            I enjoy building digital experiences that sit at the intersection
            of technology, design, and creativity. I'm passionate about
            creating useful products and turning ideas into things people
            can actually use.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">

            <a
              href="#projects"
              className="px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold
                         hover:bg-blue-700 hover:-translate-y-1
                         transition-all duration-200"
            >
              View My Work
            </a>

            

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;