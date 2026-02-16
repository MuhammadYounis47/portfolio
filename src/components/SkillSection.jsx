import React from "react";

const skillsData = [
  {
    id: "frontend",
    title: "Frontend",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z"
        />
      </svg>
    ),
    skills: ["React.js", "Next.js", "Tailwind CSS", "JavaScript (ES6+)"],
  },
  {
    id: "backend",
    title: "Backend",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z"
        />
      </svg>
    ),
    skills: ["Node.js", "Express.js"],
  },
  {
    id: "database",
    title: "Database",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"
        />
      </svg>
    ),
    skills: ["MongoDB", "Mongoose"],
  },
  {
    id: "tools",
    title: "Tools",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z"
        />
      </svg>
    ),
    skills: ["Git & GitHub", "Postman", "VS Code"],
  },
];

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: "#0E1421" }}
    >
      {/* Custom animations */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-fade-in-up { animation: fadeInUp 0.7s ease-out forwards; }
        .animate-float { animation: float 3s ease-in-out infinite; }
      `}</style>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-16 animate-fade-in-up">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4 tracking-wide bg-white/10 text-amber-300">
            My Skills
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight text-white">
            Technologies I Work With
          </h2>

          <p className="max-w-2xl mx-auto leading-relaxed text-white/70 text-base sm:text-lg">
            As a Full Stack MERN Developer, I specialize in building modern,
            scalable web applications. Here are the technologies and tools I use
            to bring ideas to life.
          </p>
        </header>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsData.map((category, index) => (
            <article
              key={category.id}
              className="group rounded-2xl p-6 transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl
              animate-fade-in-up opacity-0"
              style={{
                animationDelay: `${index * 0.12}s`,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5
                transition-all duration-300 group-hover:scale-110 animate-float"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(59,130,246,0.12))",
                  animationDelay: `${index * 0.5}s`,
                }}
              >
                <div className="text-amber-300">{category.icon}</div>
              </div>

              {/* Category Title */}
              <h3 className="font-semibold mb-4 text-white text-lg">
                {category.title}
              </h3>

              {/* Skills List */}
              <ul className="space-y-3">
                {category.skills.map((skill, idx) => (
                  <li key={idx} className="flex items-center gap-3 group/item">
                    <span className="w-2 h-2 rounded-full bg-amber-300 transition-all duration-300 group-hover/item:scale-125"></span>

                    <span className="text-white/75 text-sm sm:text-base transition-colors duration-300">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Decorative gradient line */}
              <div
                className="h-1 rounded-full mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(90deg, rgb(245,158,11), rgb(59,130,246))",
                }}
              ></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
