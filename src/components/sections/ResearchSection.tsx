import { FileText, ExternalLink } from "lucide-react";

const ResearchSection = () => {
  return (
    <section id="research" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-10 text-center">
          Research Work
        </h2>

        <div className="card-3d p-8 md:p-10 border-primary dark:border-primary border-[3px] relative">
          {/* Highlight badge */}
          <div className="absolute -top-4 left-6 btn-3d px-4 py-1 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider">
            <FileText size={12} className="inline mr-1 -mt-0.5" />
            Published Research
          </div>

          <h3 className="font-serif text-xl md:text-2xl text-card-foreground mt-2 mb-2">
            Comparative Evaluation of ML, DL, and Hybrid Models for Pneumonia Detection
          </h3>
          <p className="text-sm text-muted-foreground mb-4">Co-author · 2025</p>

          <ul className="text-sm text-muted-foreground leading-relaxed space-y-2 mb-6">
            <li className="flex gap-2">
              <span className="text-primary mt-0.5">▸</span>
              RSNA & Chest X-ray datasets (26,000+ images)
            </li>
            <li className="flex gap-2">
              <span className="text-primary mt-0.5">▸</span>
              Implemented Vision Transformers and Autoencoder + XGBoost
            </li>
            <li className="flex gap-2">
              <span className="text-primary mt-0.5">▸</span>
              Applied PCA, SMOTE, and normalization techniques
            </li>
          </ul>

          <a
            href="https://doi.org/10.1109/GIEST66547.2025.11387121"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d inline-flex items-center gap-2 px-5 py-2.5 bg-secondary text-secondary-foreground text-sm font-semibold"
          >
            View Publication <ExternalLink size={14} />
          </a>
          <p className="text-xs text-muted-foreground mt-3">
            DOI: 10.1109/GIEST66547.2025.11387121
          </p>
        </div>
      </div>
    </section>
  );
};

export default ResearchSection;
