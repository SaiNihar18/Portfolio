const skillGroups = [
  {
    category: "Programming & Databases",
    skills: ["Python", "Java", "SQL", "PostgreSQL", "MySQL", "MongoDB"],
    color: "bg-primary text-primary-foreground",
  },
  {
    category: "AI & Machine Learning",
    skills: ["Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "NLP", "LLM Applications", "RAG"],
    color: "bg-secondary text-secondary-foreground",
  },
  {
    category: "Backend & Web",
    skills: ["FastAPI", "REST APIs", "JWT Authentication", "ETL Pipelines", "HTML", "CSS", "JavaScript", "Streamlit"],
    color: "bg-accent text-accent-foreground",
  },
  {
    category: "Core CS",
    skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
    color: "bg-primary text-primary-foreground",
  },
  {
    category: "Data Science & Analytics",
    skills: ["Statistical Analysis", "Pandas", "Scikit-Learn", "Matplotlib", "NumPy"],
    color: "bg-secondary text-secondary-foreground",
  },
  {
    category: "Cloud & Tools",
    skills: ["Azure", "AWS", "Cloudflare Workers", "Render", "Git", "GitHub", "Kaggle", "GitHub Copilot", "Cursor"],
    color: "bg-accent text-accent-foreground",
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-10 text-center">
          Skills
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.category} className="card-3d p-6">
              <h3 className="font-serif text-lg text-card-foreground mb-4">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className={`btn-3d px-3 py-1 text-xs font-semibold ${group.color}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
