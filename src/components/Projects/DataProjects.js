import ProjectCard from "../ProjectCard";
import { dataProjects } from "../../data/projects";

export default function DataProjects() {
  return (
    <section id="data-projects" className="space-y-6 bg-green-50 p-6 rounded-lg">
      <h2 className="text-2xl font-semibold flex items-center gap-2">
        📊 Data Analytics Projects
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {dataProjects.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
}

