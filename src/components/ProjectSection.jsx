import React from "react";

const projects = [
  {
    id: 1,
    title: "AutoPlan.AI",
    description:
      "AI-powered architecture design platform that generates floor plans and 3D visualizations using machine learning algorithms.",
    tech: ["React", "Node.js", "MongoDB", "Python", "TensorFlow"],
    gradient: "from-violet-600 to-indigo-600",
    icon: "🏗️",
  },
  {
    id: 2,
    title: "On-Demand Home Services",
    description:
      "Comprehensive booking system connecting users with verified electricians, plumbers, and home service professionals.",
    tech: ["React", "Express", "MongoDB", "Socket.io", "Stripe"],
    gradient: "from-emerald-500 to-teal-600",
    icon: "🏠",
  },
  {
    id: 3,
    title: "Mechanic Service Platform",
    description:
      "Roadside mechanic assistance platform with real-time tracking, instant booking, and secure payment integration.",
    tech: ["React", "Node.js", "MongoDB", "Google Maps", "Twilio"],
    gradient: "from-orange-500 to-red-600",
    icon: "🔧",
  },
];

const ProjectsSection = () => {
  return (
    <section
      id="portfolio"
      className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-950 font-sans"
    >
      {/* Custom CSS animations */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.7s ease-out forwards;
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 opacity-0 animate-fade-in-up">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4 bg-indigo-500/15 text-indigo-400">
            My Work
          </span>

          <h2 className="font-bold mb-6 text-white text-3xl sm:text-4xl md:text-5xl leading-tight">
            Featured Projects
          </h2>

          <p className="max-w-2xl mx-auto leading-relaxed text-slate-300 text-base sm:text-lg">
            Crafting innovative full-stack web applications that solve real-world
            problems. From concept to deployment, I bring ideas to life with
            clean code and modern technologies.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="group rounded-2xl overflow-hidden bg-slate-900/70 border border-white/10
              transition-all duration-500 ease-out hover:-translate-y-2
              hover:shadow-[0_25px_50px_-12px_rgba(99,102,241,0.25)]
              opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${(index + 1) * 0.15}s` }}
            >
              {/* Image / Gradient Area */}
              <div className="relative h-48 overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient}
                  transition-transform duration-700 ease-out
                  group-hover:scale-[1.08]
                  flex items-center justify-center`}
                >
                  <span className="text-6xl opacity-80">{project.icon}</span>

                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>

                {/* Floating Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md bg-white/15 text-white">
                  MERN Stack
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <h3 className="font-bold mb-3 text-white text-xl transition-colors duration-300 group-hover:text-indigo-300">
                  {project.title}
                </h3>

                <p className="mb-4 leading-relaxed text-slate-300 text-sm sm:text-base line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.slice(0, 4).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full text-xs font-medium
                      bg-indigo-500/10 text-indigo-300 border border-indigo-500/20
                      transition-all duration-300 hover:scale-105"
                    >
                      {tech}
                    </span>
                  ))}

                  {project.tech.length > 4 && (
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-500/15 text-slate-300">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <button
                    className="flex-1 py-3 px-4 rounded-xl font-semibold text-sm
                    bg-indigo-600 text-white
                    transition-all duration-300 hover:scale-105 hover:shadow-lg
                    flex items-center justify-center gap-2"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                    Live Demo
                  </button>

                  <button
                    className="py-3 px-4 rounded-xl font-semibold text-sm
                    border border-slate-500/40 text-slate-300
                    transition-all duration-300 hover:scale-105
                    hover:bg-white/5
                    flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    Code
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div
          className="text-center mt-16 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          <button
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold
            bg-gradient-to-br from-indigo-600 to-indigo-500 text-white
            transition-all duration-300 hover:scale-105
            shadow-[0_10px_40px_-10px_rgba(99,102,241,0.5)]"
          >
            View All Projects
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
