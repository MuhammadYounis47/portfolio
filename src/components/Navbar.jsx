import { useState } from "react";
import { RiMenuAddLine, RiCloseLine } from "react-icons/ri";
import { Link } from "react-router-dom";

const navItems = [
  { id: 1, label: "Home", sectionId: "home" },
  { id: 2, label: "About", sectionId: "about" },
  { id: 3, label: "Skills", sectionId: "skills" },
  { id: 4, label: "Portfolio", sectionId: "portfolio" },
  { id: 5, label: "Contact", sectionId: "contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className="fixed top-6 left-1/2 -translate-x-1/2 max-w-5xl w-[95%]
        rounded z-50 bg-white/10 backdrop-blur-xl border border-white/20
        shadow-lg shadow-black/20 text-white"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-around">
          {/* Logo */}
          <a
          href="#home" 
          className="text-2xl font-bold text-amber-300">YounisTech</a>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex gap-8 text-sm font-medium">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.sectionId)}
                  className="hover:text-amber-300 transition text-xl"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Icon */}
          <div
            className="lg:hidden text-2xl cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            {open ? <RiCloseLine /> : <RiMenuAddLine />}
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="fixed top-24 left-0 w-full bg-[rgb(18,18,62)] text-white lg:hidden z-40">
          <ul className="flex flex-col items-center gap-6 py-6 text-sm font-medium">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => {
                    scrollToSection(item.sectionId);
                    setOpen(false);
                  }}
                  className="hover:text-red-500 transition"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;
