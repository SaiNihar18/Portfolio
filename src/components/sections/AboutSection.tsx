import { MapPin, GraduationCap, Target } from "lucide-react";
import avatar from "@/assets/avatar.jpg";

const AboutSection = () => {
  const details = [
    { icon: MapPin, label: "Location", value: "Amaravati, India" },
    { icon: GraduationCap, label: "Education", value: "B.Tech CSE, VIT Amaravati (CGPA: 9.0)" },
    { icon: Target, label: "Career Focus", value: "Data Analyst / Data Scientist / ML Engineer" },
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-10 animate-slide-up text-center">
          About Me
        </h2>

        <div className="card-3d p-8 md:p-10">
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            <div className="w-40 h-40 avatar-ring flex-shrink-0">
              <img src={avatar} alt="Sai Nihar Kunala" className="w-full h-full object-cover rounded-full" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <p className="text-muted-foreground leading-relaxed mb-6">
                Data Science undergraduate with hands-on experience in exploratory data analysis,
                machine learning, and deep learning on real-world datasets. Strong in building
                data-driven solutions, model experimentation, evaluation, and converting analytical
                results into actionable insights.
              </p>
              <div className="flex flex-col gap-3">
                {details.map((d) => (
                  <div key={d.label} className="flex items-center gap-3 justify-center md:justify-start">
                    <div className="btn-3d p-2 bg-primary text-primary-foreground">
                      <d.icon size={16} />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{d.label}</span>
                      <p className="text-card-foreground font-medium text-sm">{d.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
