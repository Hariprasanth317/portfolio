import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="print-only-sheet w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#11151C] text-[#F2F4F8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#11151C]/95 backdrop-blur border-b border-white/10">
          <h3 id="resume-modal-title" className="font-display text-base font-semibold">
            Resume Summary
          </h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume summary"
              className="w-9 h-9 rounded-lg border border-white/15 text-[#D0D5DD] hover:text-white hover:bg-white/5 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="border-b border-white/10 print:border-gray-300 pb-5">
            <h2 className="font-display text-3xl font-semibold tracking-tight">
              {PROFILE.name}
            </h2>
            <p className="text-sm text-[#D0D5DD] print:text-gray-700 mt-1">
              {PROFILE.roleLine}
            </p>
            <p className="text-xs text-[#98A2B3] print:text-gray-600 mt-2">
              {PROFILE.email} · {PROFILE.phoneDisplay} · {PROFILE.location} · {PROFILE.linkedinLabel}
            </p>
          </div>

          <section>
            <h4 className="font-display text-sm font-semibold text-[#60A5FA] print:text-blue-700 mb-2">
              Education
            </h4>
            <p className="text-sm font-medium">
              {EDUCATION.degree} in {EDUCATION.major}
            </p>
            <p className="text-xs text-[#98A2B3] print:text-gray-600 mt-0.5">
              {EDUCATION.institution} · {EDUCATION.period} ({EDUCATION.status})
            </p>
          </section>

          <section>
            <h4 className="font-display text-sm font-semibold text-[#60A5FA] print:text-blue-700 mb-2">
              Skills
            </h4>
            <div className="space-y-2 text-xs">
              {SKILL_GROUPS.map((group) => (
                <p key={group.title} className="leading-relaxed">
                  <span className="font-medium text-[#F2F4F8] print:text-gray-900">
                    {group.title}:{' '}
                  </span>
                  <span className="text-[#98A2B3] print:text-gray-700">
                    {group.skills.join(', ')}
                  </span>
                </p>
              ))}
            </div>
          </section>

          <section>
            <h4 className="font-display text-sm font-semibold text-[#60A5FA] print:text-blue-700 mb-3">
              Projects
            </h4>
            <div className="space-y-3.5">
              {PROJECTS.map((project) => (
                <div key={project.id}>
                  <p className="text-sm font-medium">
                    {project.title}
                  </p>
                  <p className="text-xs text-[#98A2B3] print:text-gray-700 mt-0.5 leading-relaxed">
                    {project.summary}
                  </p>
                  <p className="text-[11px] font-mono text-[#98A2B3] print:text-gray-500 mt-1">
                    {project.stack.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h4 className="font-display text-sm font-semibold text-[#60A5FA] print:text-blue-700 mb-3">
              Certifications
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="text-xs">
                  <p className="font-medium text-[#F2F4F8] print:text-gray-900">
                    {cert.title}
                  </p>
                  <p className="text-[#98A2B3] print:text-gray-600 mt-0.5">
                    {cert.issuer}
                    {cert.period ? ` · ${cert.period}` : ''}
                  </p>
                  <p className="text-[#98A2B3] print:text-gray-700 mt-0.5">
                    {cert.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
