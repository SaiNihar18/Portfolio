const skillGroups = [
  {
    category: "Programming & Databases",
    skills: ["Python", "Java", "R", "MySQL", "MongoDB"],
    color: "bg-primary text-primary-foreground",
  },
  {
    category: "Data Analysis",
    skills: ["Exploratory Data Analysis", "Data Cleaning", "Feature Engineering"],
    color: "bg-secondary text-secondary-foreground",
  },
  {
    category: "Machine Learning",
    skills: ["Supervised Learning", "Classification", "Model Evaluation"],
    color: "bg-accent text-accent-foreground",
  },
  {
    category: "Deep Learning",
    skills: ["CNNs", "ResNet", "Vision Transformers", "Model Fine-tuning"],
    color: "bg-primary text-primary-foreground",
  },
  {
    category: "Libraries & Tools",
    skills: ["Pandas", "NumPy", "Scikit-learn", "TensorFlow", "PyTorch", "Matplotlib", "Git", "Excel", "Kaggle"],
    color: "bg-secondary text-secondary-foreground",
  },
  {
    category: "Cloud",
    skills: ["Azure", "AWS"],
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
