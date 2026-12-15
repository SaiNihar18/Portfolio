import Reveal from "@/components/Reveal";
import { MapPin, GraduationCap } from "lucide-react";
import avatar from "@/assets/about.webp";

const AboutSection = () => {
  const details = [
    { icon: MapPin, label: "Location", value: "Amaravati, India" },
    { icon: GraduationCap, label: "Education", value: "B.Tech CSE, VIT Amaravati" },
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <Reveal className="text-center mb-10"><h2 className="font-serif text-3xl md:text-4xl text-foreground heading-stripe">About Me</h2></Reveal>

        <Reveal><div className="card-3d p-8 md:p-10">
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            <div className="w-44 h-56 about-photo-frame flex-shrink-0">
              <img src={avatar} alt="Sai Nihar Kunala" className="w-full h-full object-cover object-top" loading="lazy" width={720} height={960} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <p className="text-muted-foreground leading-relaxed mb-6">
                Computer Science undergraduate interested in Artificial Intelligence and Machine
                Learning, with experience in real-world data, machine learning models, and
                techniques like semantic search and embeddings. Actively applying data science to
                build practical solutions.
              </p>
              <div className="flex flex-col gap-3">
                {details.map((d, i) => (
                  <Reveal key={d.label} delay={250 + i * 120}>
                  <div className="flex items-center gap-3 justify-center md:justify-start">
                    <div className="tag-3d p-2 bg-primary text-primary-foreground">
                      <d.icon size={16} />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{d.label}</span>
                      <p className="text-card-foreground font-medium text-sm">{d.value}</p>
                    </div>
                  </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div></Reveal>
      </div>
    </section>
  );
};

export default AboutSection;
