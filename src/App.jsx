import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Service from "./pages/Service";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import { Toaster } from 'react-hot-toast'; // ✅ import toast

const App = () => {
  return (
    <>
      <Navbar />
      {/* Toast container */}
      <Toaster position="top-right" reverseOrder={false} />
      
      <div className="bg-[#0E1421]">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/about" element={<About />} /> */}
          <Route path="/service" element={<Service />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </>
  );
};

export default App;