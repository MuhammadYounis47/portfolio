// AboutMe.jsx
import React from 'react';
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";


export default function AboutMe() {
  const { ref, inView } = useInView({
  triggerOnce: true,
  threshold: 0.5,
});
  return (
    <section id='about'>   
       <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 font-outfit text-white relative overflow-hidden">
      {/* Background decorative blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-700/5 rounded-full blur-3xl" />
      </div>

      <main className="relative z-10 flex items-center justify-center min-h-screen px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="w-full max-w-6xl">
          {/* Main Card */}
          <div className="bg-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-800/50 shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left side - Avatar */}
              <div className="relative p-10 lg:p-14 flex items-center justify-center bg-gradient-to-br from-primary-900/20 to-slate-900/50">
                {/* Decorative rings */}
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <div className="w-80 h-80 border border-primary-500/30 rounded-full" />
                  <div className="absolute w-96 h-96 border border-primary-500/20 rounded-full" />
                </div>

                <div className="relative float-animation">
                  <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80">
                    {/* Animated gradient ring */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-500 via-purple-500 to-pink-500 gradient-animate p-1">
                      <div className="w-full h-full rounded-full bg-slate-900" />
                    </div>

                    {/* Avatar placeholder */}
                    <div className="absolute inset-2 rounded-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center overflow-hidden pulse-glow">
                      <img
                        src="/rounded.png"           // ← yahan apni photo ka correct path likho
                        alt="Muhammad - Full Stack Developer"
                        className="w-full h-full object-cover"   // ← yeh bohot important hai!
                      />
                    </div>

                    {/* Decorative dots */}
                    <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary-500 rounded-full opacity-60" />
                    <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-purple-500 rounded-full opacity-60" />
                    <div className="absolute top-1/2 -right-8 w-4 h-4 bg-pink-500 rounded-full opacity-60" />
                  </div>

                  {/* Available badge */}
                  <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-600 to-purple-600 px-6 py-2.5 rounded-full shadow-lg text-sm font-medium flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse" />
                    Available for Work
                  </div>
                </div>
              </div>

              {/* Right side - Content */}
              <div className="p-10 lg:p-14 flex flex-col justify-center">
                <div className="inline-flex items-center gap-3 mb-5">
                  <span className="w-12 h-0.5 bg-gradient-to-r from-primary-500 to-purple-500" />
                  <span className="text-primary-400 font-medium tracking-wider uppercase text-sm">
                    About Me
                  </span>
                </div>

                <h2 className="font-space text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                  Who I Am
                </h2>

                <p className="text-slate-400 text-lg leading-relaxed mb-10">
                  I'm a passionate Full Stack MERN Developer with expertise in building scalable web applications. With a keen eye for detail and a commitment to clean code, I transform complex ideas into elegant, user-friendly solutions that drive business growth and enhance user experiences.
                </p>

                {/* Skills */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                  {[
                    {
                      title: 'Full Stack MERN',
                      desc: 'MongoDB, Express, React, Node',
                      gradient: 'from-primary-500 to-purple-600',
                      icon: (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                        />
                      ),
                    },
                    {
                      title: 'REST API Development',
                      desc: 'Scalable & Secure APIs',
                      gradient: 'from-blue-500 to-cyan-600',
                      icon: (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      ),
                    },
                    {
                      title: 'Responsive UI Design',
                      desc: 'Mobile-First Approach',
                      gradient: 'from-pink-500 to-rose-600',
                      icon: (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      ),
                    },
                    {
                      title: 'Auth & Database',
                      desc: 'JWT, OAuth, MongoDB',
                      gradient: 'from-emerald-500 to-teal-600',
                      icon: (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                        />
                      ),
                    },
                  ].map((skill, i) => (
                    <div
                      key={i}
                      className="group flex items-center gap-4 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:border-primary-500/50 hover:bg-slate-800/50 transition-all duration-300 skill-item"
                    >
                      <div
                        className={`w-12 h-12 rounded-lg bg-gradient-to-br ${skill.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}
                      >
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          {skill.icon}
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-white group-hover:text-primary-300 transition-colors">
                          {skill.title}
                        </h3>
                        <p className="text-sm text-slate-500">{skill.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-4">
                  <a 
                  href="/youniscv.pdf"
                      download="Muhammad_Younis_MERN_Developer_CV.pdf"
                  className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary-600 to-purple-600 rounded-xl font-semibold text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 hover:scale-105 transition-all duration-300 overflow-hidden">
                   
                    <span className="absolute inset-0 bg-gradient-to-r from-primary-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <svg
                      className="relative w-5 h-5 group-hover:animate-bounce"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <span>Download CV</span>
                  </a>

                  <a 
                  href='#contact'
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-slate-800/50 border border-slate-700 rounded-xl font-semibold text-white hover:bg-slate-800 hover:border-primary-500/50 hover:scale-105 transition-all duration-300">
                    <svg
                      className="w-5 h-5 text-primary-400 group-hover:rotate-12 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                    Let's Talk
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Stats bar */}
          <div ref={ref} className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-5">
  {[
    { value: 2, suffix: "+", label: "Years Experience", gradient: "from-primary-400 to-purple-400" },
    { value: 5, suffix: "+", label: "Projects Completed", gradient: "from-blue-400 to-cyan-400" },
    { value: 12, suffix: "+", label: "Happy Clients", gradient: "from-pink-400 to-rose-400" },
    { value: 100, suffix: "%", label: "Client Satisfaction", gradient: "from-emerald-400 to-teal-400" },
  ].map((stat, i) => (
    <div
      key={i}
      className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-800/50 p-6 text-center hover:border-primary-500/30 transition-colors"
    >
      <div
        className={`text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}
      >
        {inView && (
          <CountUp
            start={0}
            end={stat.value}
            duration={2}
            suffix={stat.suffix}
          />
        )}
      </div>

      <div className="text-slate-500 text-sm mt-2">{stat.label}</div>
    </div>
  ))}
</div>
        </div>
      </main>
    </div>
    </section>

  );
}