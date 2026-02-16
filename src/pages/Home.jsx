import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Typed from "typed.js";
import { FaCode } from "react-icons/fa";
import About from "../components/About";
import AboutMe from "../components/About";
import SkillsSection from "../components/SkillSection";
import ProjectsSection from "../components/ProjectSection";
import Contact from "./Contact";
import ContactSection from "../components/Contact";

const Home = () => {
  const typedRef = useRef(null);
  const typedInstance = useRef(null);

  useEffect(() => {
    const options = {
      strings: ['Mern Stack Developer', 'UI/UX Designer', 'Content Writer'],
      typeSpeed: 50,
      backSpeed: 30,
      loop: true,
    };

    if (typedRef.current) {
      typedInstance.current = new Typed(typedRef.current, options);
    }

    return () => {
      typedInstance.current?.destroy();
    };
  }, []);

  return (
    <>
    <section id="home" className="min-h-screen text-white flex items-center mt-20 lg:mt-10">
      {/* Wrapper with padding for responsive spacing */}
      <div className=" mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between">
        
        {/* Left Text Side */}
        <div className="md:w-1/2">
          <p className="font-semibold text-lg md:text-xl mb-4">
            HELLO! My name is <span className="text-[#9c97f1]">Muhammad Younis</span>
          </p>

          <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            And I am a passionate <br />
            <span
              ref={typedRef}
              className="text-[#9c97f1]"
              style={{ whiteSpace: "pre" }}
            />
          </h1>

          <p className="text-gray-300 mb-8 leading-relaxed">
            I'm a Full Stack Developer creating modern, fast and responsive web applications.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
            to="/portfolio"
              className="bg-[#9c97f1] px-6 py-3 rounded-full text-sm font-semibold hover:bg-violet-500 transition"
            >
              View Work
            </Link>

            <Link
              to="/contact"
              className="border border-violet-600 px-6 py-3 rounded-full text-sm font-semibold hover:bg-violet-500 transition"
            >
              Hire Me
            </Link>
          </div>
        </div>

        {/* Right Image Side */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="/ex-pic.png"
            alt="Muhammad Younis"
            className="w-full max-w-md"
          />
        </div>
      </div>

        

    </section>

    {/* Experience code start from here */}

    <hr className="border-[#9c97f1] m-[40px] mx-[84px] h-[1.2px]" />

<div className="m-[40px] mx-[84px] min-h-[80vh]">
<div className="flex flex-wrap items-start justify-around">
  {/* Heading */}
  <div>
  <span className="text-gray-500 text-sm tracking-wide">
    What I Have Done So Far
  </span>

  <h1 className="text-white font-bold lg:text-3xl text-2xl mb-12">
    Work Experience
  </h1>

  {/* MAIN WRAPPER */}
  

    {/* LEFT SIDE – EXPERIENCE */}
    
      <div className="border-l-2 border-[#9c97f1] pl-6 relative">
        <div className="absolute -left-[9px] top-1 w-4 h-4 bg-[#9c97f1] rounded-full"></div>

        <h2 className="text-white text-xl font-semibold">
          Thinkfeat Software Solution
        </h2>

        <p className="text-[#9c97f1] font-medium">
          Frontend & Backend Developer
        </p>

        <p className="text-gray-400 mt-3 max-w-[420px] leading-relaxed">
          Worked on modern web applications using React, Tailwind CSS, 
          Node.js and MongoDB. Built responsive UI components and handled 
          backend APIs.
        </p>
         
      </div>
    
      </div>
      
    
       <img
        src="/hero-sec.png"
        alt="experience"
        className=" hidden lg:flex w-[400px] rounded-2xl animate-float-slow"
      />
    </div>
  </div>
      <AboutMe/>
    <SkillsSection/>
    <ProjectsSection/>
    <ContactSection/>
    </>
  );
};

export default Home;
