import React from "react";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Projects from "./components/Projects";   // merged Web + Data projects
import Contact from "./components/Contact";

function App() {
  return (
    // 🔑 Global background + responsive text layout
    <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 min-h-screen text-white">
      <Navbar />
      <main className="w-full px-6 md:px-20 lg:px-40 space-y-16">
        <About />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;

