import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectDiagram } from './ProjectDiagrams';
import { IntrusionSimulator } from './IntrusionSimulator';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#11151C] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6 pb-6 border-b border-white/10">
          <div>
            <p className="text-xs font-mono text-[#60A5FA] mb-2">
              Project {project.index} · {project.categoryLabel} · {project.role}
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#F2F4F8] leading-tight"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-10 h-10 rounded-lg border border-white/15 text-[#D0D5DD] hover:text-white hover:bg-white/5 inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-6">
          <div className="rounded-xl overflow-hidden border border-white/10">
            <ProjectDiagram type={project.diagramType} />
          </div>

          {project.problem && (
            <div>
              <h4 className="font-display text-base font-semibold text-[#F2F4F8] mb-2">
                Problem Context
              </h4>
              <p className="text-sm text-[#98A2B3] leading-relaxed">
                {project.problem}
              </p>
            </div>
          )}

          <div>
            <h4 className="font-display text-base font-semibold text-[#F2F4F8] mb-3">
              Design &amp; Implementation
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D0D5DD] leading-relaxed">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-[#60A5FA] font-mono shrink-0">–</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.hasSimulator && (
            <div className="pt-2">
              <IntrusionSimulator />
            </div>
          )}

          <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-mono text-[#98A2B3]">
              Stack: {project.stack.join(' · ')}
            </p>
            <p className="text-xs text-[#98A2B3]">
              Source code and demo links will be added when published.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
