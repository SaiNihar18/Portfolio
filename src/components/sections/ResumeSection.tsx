import Reveal from "@/components/Reveal";
import { useState } from "react";
import { Download, Eye, ExternalLink, FileSearch, X, ZoomIn, ZoomOut } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
const RESUME_URL = "/Resume_.pdf";

const ResumeSection = () => {
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(100);

  return (
    <section id="resume" className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <Reveal className="mb-10"><h2 className="font-serif text-3xl md:text-4xl text-foreground heading-stripe">Resume</h2></Reveal>

        <Reveal variant="pop"><div className="card-3d p-10 inline-flex flex-col items-center mx-auto group">
          <div className="tag-3d p-6 bg-muted mb-6 transition-transform duration-300 group-hover:scale-105 group-hover:bg-muted/70">
            <FileSearch size={48} className="text-muted-foreground transition-transform duration-300 group-hover:translate-y-[-4px]" />
          </div>
          <button
            onClick={() => {
              // Phones/tablets cannot render PDFs inside an iframe, so open the file directly.
              if (window.matchMedia("(pointer: coarse)").matches) { window.open(RESUME_URL, "_blank", "noopener"); return; }
              setZoom(100); setOpen(true);
            }}
            className="btn-3d flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-semibold"
          >
            <Eye size={18} /> Preview Resume
          </button>
        </div></Reveal>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-5xl w-[95vw] h-[90vh] sm:h-[85vh] p-0 gap-0 flex flex-col overflow-hidden [&>button[class*='absolute']]:hidden">
          <DialogTitle className="sr-only">Resume Preview</DialogTitle>

          {/* Toolbar */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/50">
            <span className="text-sm font-medium text-foreground">Resume</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setZoom((z) => Math.max(50, z - 25))}
                className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Zoom out"
              >
                <ZoomOut size={16} />
              </button>
              <span className="text-xs text-muted-foreground w-10 text-center">{zoom}%</span>
              <button
                onClick={() => setZoom((z) => Math.min(200, z + 25))}
                className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Zoom in"
              >
                <ZoomIn size={16} />
              </button>
              <div className="w-px h-5 bg-border mx-1" />
              <a
                href={RESUME_URL}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Download"
              >
                <Download size={16} />
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Open in new tab"
              >
                <ExternalLink size={16} />
              </a>
              <div className="w-px h-5 bg-border mx-1" />
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* PDF Viewer */}
          <div className="flex-1 overflow-auto bg-muted/30">
            <iframe
              key={zoom}
              src={`${RESUME_URL}#zoom=${zoom}`}
              title="Resume Preview"
              className="mx-auto block border-0"
              style={{ width: "100%", height: "100%", minHeight: "100%" }}
            />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ResumeSection;
