const skills = {
  Languages: ["Python", "JavaScript", "C++", "Java", "SQL"],
  Frameworks: ["React", "Next.js", "Tailwind CSS", "Node.js", "Angular"],
  Cloud: ["AWS", "GCP", "Firebase", "MongoDB"],
  SoftSkills: ["Problem Solving", "Communication", "Leadership", "Teamwork"]
};

export default function Skills() {
  return (
    <section className="py-20 px-6 bg-black text-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-8">Skills</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="bg-gray-900 p-6 rounded-xl">
              <h3 className="text-xl font-medium mb-4">{category}</h3>
              <ul className="flex flex-wrap gap-2">
                {items.map(skill => (
                  <li
                    key={skill}
                    className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
