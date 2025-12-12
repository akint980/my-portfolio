import React from "react";
import ProjectCard from "../ProjectCard";
import { webProjects, dataProjects } from "../../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="space-y-12">
      <div className="space-y-6 bg-blue-50 p-6 rounded-lg">
        <h2 className="text-2xl font-bold text-gray-900">💻 Web Projects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {webProjects.map((p, i) => (
            <ProjectCard key={i} project={p} />
          ))}
        </div>
      </div>

      <div className="space-y-6 bg-green-50 p-6 rounded-lg">
        <h2 className="text-2xl font-bold text-gray-900">📊 Data Analytics Projects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dataProjects.map((p, i) => (
            <ProjectCard key={i} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

