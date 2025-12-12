function ProjectCard({ project }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-40 object-cover rounded-lg"
      />
      <h3 className="text-lg font-semibold mt-2">{project.title}</h3>
      <p className="text-gray-600">{project.description}</p>

      {/* 🔑 This is the button */}
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          View Project
        </a>
      )}
    </div>
  );
}

export default ProjectCard;

