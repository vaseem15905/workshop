const projects = [
  {
    title: "Helmet Detection & Number Plate Extraction",
    description:
      "Real-time AI system for helmet detection and number plate extraction using YOLO.",
  },
  {
    title: "Placements Preparation Portal",
    description:
      "Full-stack web portal to assist students in placement preparation.",
  },
  {
    title: "Home Surveillance & Alert System",
    description:
      "Real-time intrusion detection system with automated alert messaging.",
  },
];

export default function Projects() {
  return (
    <section className="py-20 px-6 bg-gray-900 text-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-8">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map(project => (
            <div
              key={project.title}
              className="bg-black p-6 rounded-xl border border-gray-800"
            >
              <h3 className="text-xl font-medium mb-3">{project.title}</h3>
              <p className="text-gray-400 text-sm">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
