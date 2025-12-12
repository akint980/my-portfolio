import About from "../components/About";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <div className="space-y-16">
      <About />
      <Projects />
      <Contact />
    </div>
  );
}
