import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Semantic Cache Search",
    subtitle: "Cluster-Aware Semantic Retrieval API",
    bullets: [
      "Built FastAPI search pipeline using MiniLM embeddings, FAISS, and GMM-based fuzzy clustering",
      "Implemented semantic cache to detect paraphrased repeat queries and reduce lookup latency",
    ],
    tech: ["Python", "FastAPI", "FAISS", "SentenceTransformers"],
    github: "https://github.com/SaiNihar18/semantic-cache-search",
  },
  {
    title: "RiskTwin India",
    subtitle: "Real-Time Multi-Risk Intelligence Platform",
    bullets: [
      "Analyzes location risk with live weather, AQI, and hazard feeds plus explainable scoring panels",
      "Interactive India map and safe-place recommendations for decision-support use cases",
    ],
    tech: ["React", "TypeScript", "Leaflet", "Tailwind CSS"],
    github: "https://github.com/SaiNihar18/risktwin-india",
  },
  {
    title: "Doom Patrol",
    subtitle: "Privacy-First Anti Doom-Scrolling Extension",
    bullets: [
      "Chrome extension tracks active session time and rapid scroll velocity on addictive feeds",
      "Injects intervention overlays with friction controls, while keeping all data on-device",
    ],
    tech: ["JavaScript", "Chrome Extension", "HTML", "CSS"],
    github: "https://github.com/SaiNihar18/doom-patrol",
  },
  {
    title: "Walmart Data Insights",
    subtitle: "End-to-End Data Analysis",
    bullets: [
      "Data cleaning, EDA, and feature engineering on sales data",
      "SQL analysis for sales trends, customer behavior, and product profitability",
    ],
    tech: ["Python", "SQL", "Pandas", "Matplotlib"],
    github: "https://github.com/SaiNihar18/walmart-data-insights",
  },
  {
    title: "Pashu Vision",
    subtitle: "AI Livestock Breed Recognition",
    bullets: [
      "ONNX ResNet-50 model to classify 41 cattle and buffalo breeds",
      "Client-side inference with multilingual support and optimized performance",
    ],
    tech: ["Python", "ONNX", "ResNet-50", "JavaScript"],
    github: "https://github.com/SaiNihar18/Pashu-Vision",
  },
  {
    title: "Brain Tumor Detection",
    subtitle: "Deep Learning for MRI Classification",
    bullets: [
      "Xception CNN model for MRI classification",
      "Applied preprocessing, normalization, and data augmentation",
    ],
    tech: ["Python", "TensorFlow", "Xception", "NumPy"],
    github: "https://github.com/SaiNihar18/NeuroScanAI",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-10 text-center">
          Projects
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((proj) => (
            <div key={proj.title} className="card-3d p-6 flex flex-col">
              <h3 className="font-serif text-xl text-card-foreground mb-1">{proj.title}</h3>
              <p className="text-xs font-semibold text-primary mb-3">{proj.subtitle}</p>
              <ul className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1 space-y-1">
                {proj.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-primary mt-1">▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {proj.tech.map((t) => (
                  <span key={t} className="btn-3d px-2 py-0.5 text-xs bg-muted text-muted-foreground font-semibold">
                    {t}
                  </span>
                ))}
              </div>
              <a href={proj.github} target="_blank" rel="noopener noreferrer" className="btn-3d flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-semibold mt-auto">
                GitHub <ExternalLink size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
