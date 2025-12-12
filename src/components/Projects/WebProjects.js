import ProjectCard from "../ProjectCard";
import { webProjects } from "../../data/projects";

export default function WebProjects() {
  return (
    <section id="web-projects" className="space-y-6 bg-blue-50 p-6 rounded-lg">
      <h2 className="text-2xl font-semibold flex items-center gap-2">
        💻 Web Projects
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {webProjects.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
}
