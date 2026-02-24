import { Award } from "lucide-react";

const certifications = [
  { title: "Microsoft Azure Data Fundamentals (DP-900)", year: "2025" },
  { title: "Oracle Cloud Infrastructure Generative AI Professional", year: "2025" },
  { title: "NPTEL Data Science for Engineers (Elite + Silver)", year: "2025" },
];

const achievements = [
  "Top 5% nationwide in NPTEL Data Science for Engineers",
  "Smart India Hackathon 2025 – Top 4 out of 100 teams (internal selection)",
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-10 text-center">
          Certifications & Achievements
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Certifications */}
          <div className="card-3d p-6">
            <h3 className="font-serif text-xl text-card-foreground mb-5 flex items-center gap-2">
              <Award size={20} className="text-primary" /> Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert) => (
                <div key={cert.title} className="flex items-start gap-3">
                  <span className="btn-3d px-2 py-0.5 text-xs bg-accent text-accent-foreground font-bold flex-shrink-0 mt-0.5">
                    {cert.year}
                  </span>
                  <p className="text-sm text-card-foreground font-medium">{cert.title}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="card-3d p-6">
            <h3 className="font-serif text-xl text-card-foreground mb-5 flex items-center gap-2">
              <Award size={20} className="text-accent" /> Achievements
            </h3>
            <div className="space-y-4">
              {achievements.map((ach, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-primary font-bold text-lg leading-none mt-0.5">★</span>
                  <p className="text-sm text-card-foreground font-medium">{ach}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
