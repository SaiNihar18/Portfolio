import Reveal from "@/components/Reveal";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "IntelVault",
    subtitle: "AI-Powered Document Intelligence & Chat Platform",
    bullets: [
      "Developed a full-stack, AI-powered document intelligence platform enabling teams to securely organize workspaces and upload complex documents",
      "Implemented a context-aware AI chatbot using Retrieval-Augmented Generation (RAG) to retrieve precise answers directly from user files",
    ],
    tech: ["RAG", "FastAPI", "Supabase", "React"],
    github: "https://github.com/SaiNihar18/IntelVault",
    live: "https://intelvault.intelvault.workers.dev/",
    image: "/project_thumbnails/IntelVault.webp",
  },
  {
    title: "Semantic Cache Search",
    subtitle: "Cluster-Aware Semantic Retrieval API",
    bullets: [
      "Built FastAPI search pipeline using MiniLM embeddings, FAISS, and GMM-based fuzzy clustering",
      "Implemented semantic cache to detect paraphrased repeat queries and reduce lookup latency",
    ],
    tech: ["Python", "FastAPI", "FAISS", "SentenceTransformers"],
    github: "https://github.com/SaiNihar18/semantic-cache-search",
    live: "https://semantic-cache-search.vercel.app/",
    image: "/project_thumbnails/Sematic_Cache.webp",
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
    live: "https://pashu-vision-three.vercel.app/",
    image: "/project_thumbnails/Pashu_Vision.webp",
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
    live: "https://risktwin-india.vercel.app/",
    image: "/project_thumbnails/Risk_Twin.webp",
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
    live: null,
    image: "/project_thumbnails/Doom_patrol.webp",
  },
  {
    title: "Walmart Data Insights",
    subtitle: "End-to-End Data Analysis",
    bullets: [
      "Built a retail analytics platform with a Python ETL pipeline to process 10k+ Walmart records and load cleaned data into PostgreSQL",
      "Solved 9 retail business problems using SQL and ML (K-Means/XGBoost) with an interactive Streamlit dashboard",
    ],
    tech: ["Python", "PostgreSQL", "SQL", "Streamlit", "XGBoost"],
    github: "https://github.com/SaiNihar18/walmart-data-insights",
    live: "https://walmart-data-insights.streamlit.app",
    image: "/project_thumbnails/walmart_data_insights.webp",
  },
  {
    title: "PiSec Guardian",
    subtitle: "Pi-hole Companion Network Dashboard",
    bullets: [
      "Built a polished DNS monitoring dashboard for a Raspberry Pi Zero 2 W running Pi-hole, with policy list management and network alert review",
      "Designed a modern operations console UI focused on day-to-day network visibility without exposing sensitive data",
    ],
    tech: ["React", "Pi-hole", "Raspberry Pi", "TypeScript"],
    github: "https://github.com/SaiNihar18/pisec-guardian",
    live: "https://pisec-guardian.vercel.app/",
    image: "/project_thumbnails/PiSec.webp",
  },
  {
    title: "Brain Tumor Detection",
    subtitle: "Deep Learning for MRI Classification",
    bullets: [
      "Developed a fine-tuned Xception CNN model to classify brain tumor MRI scans into four distinct categories with high accuracy",
      "Implemented advanced preprocessing pipelines featuring CLAHE contrast enhancement, min-max scaling, and real-time data augmentation",
    ],
    tech: ["Python", "TensorFlow", "Xception", "NumPy"],
    github: "https://github.com/SaiNihar18/NeuroScanAI",
    live: "https://neuro-scan-ai-gray.vercel.app/",
    image: "/project_thumbnails/Brain_Tumor.webp",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-10"><h2 className="font-serif text-3xl md:text-4xl text-foreground heading-stripe">Projects</h2></Reveal>

        <div className="grid gap-8 sm:grid-cols-2">
          {projects.map((proj, i) => (
            <Reveal key={proj.title} delay={(i % 2) * 120} className="h-full">
            <div className="card-3d flex flex-col overflow-hidden group h-full">

              {/* Thumbnail */}
              <div className="w-full aspect-video border-b-[3px] border-foreground dark:border-border overflow-hidden bg-muted">
                {proj.image ? (
                  <img
                    src={proj.image}
                    alt={proj.title}
                    loading="lazy"
                    decoding="async"
                    width={1000}
                    height={563}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 flex items-center justify-center font-serif text-lg font-bold text-muted-foreground/50 select-none px-6 text-center">
                    {proj.title}
                  </div>
                )}
              </div>

              {/* Body — flex-1 so all cards in a row stretch to the same height */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-serif text-xl text-card-foreground mb-1 leading-tight">
                  {proj.title}
                </h3>
                <p className="text-xs font-semibold text-primary mb-3 uppercase tracking-wide">
                  {proj.subtitle}
                </p>

                {/* Bullets — flex-1 pushes tags + buttons to the bottom */}
                <ul className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1 space-y-2">
                  {proj.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-primary mt-0.5 flex-shrink-0">▸</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="tag-3d px-2 py-0.5 text-xs bg-muted text-muted-foreground font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Action buttons — always pinned to the bottom */}
                <div className="flex gap-3 mt-auto">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn-3d flex items-center justify-center gap-2 px-3 py-2 text-sm font-semibold ${
                      proj.live
                        ? "flex-1 bg-accent text-accent-foreground"
                        : "w-full bg-primary text-primary-foreground"
                    }`}
                  >
                    GitHub <ExternalLink size={14} />
                  </a>
                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-3d flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary text-primary-foreground text-sm font-semibold"
                    >
                      Live Demo <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>

            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
