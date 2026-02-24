import { Download, FileText } from "lucide-react";

const ResumeSection = () => {
  return (
    <section id="resume" className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-10">
          Resume
        </h2>

        <div className="card-3d p-10 inline-flex flex-col items-center mx-auto">
          <div className="btn-3d p-6 bg-muted mb-6">
            <FileText size={48} className="text-muted-foreground" />
          </div>
          <p className="text-muted-foreground mb-6 text-sm">
            Download my resume to learn more about my experience and qualifications.
          </p>
          <a
            href="#"
            className="btn-3d flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-semibold"
          >
            <Download size={18} /> Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
