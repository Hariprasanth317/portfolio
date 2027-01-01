import { useMemo, useState } from 'react';
import { ArrowUpRight, Compass, Lightbulb, Play, Users } from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  ABOUT_PARAGRAPHS,
  CERTIFICATIONS,
  EDUCATION,
  MARQUEE_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  STRENGTHS,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectDiagram } from './components/ProjectDiagrams';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { ContactSection } from './components/ContactSection';

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'hardware', label: 'Hardware & Embedded' },
  { id: 'software', label: 'Software & Web' },
];

const STRENGTH_ICONS = [Compass, Users, Lightbulb];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#0B0D11] text-[#F2F4F8] relative">
      <div className="no-print fixed inset-0 pointer-events-none z-0 engineering-grid ambient-backdrop" aria-hidden="true" />

      <div className="relative z-10">
        <Navbar />

        <main className="no-print">
          <Hero onOpenResume={() => setResumeOpen(true)} />

          <div
            className="marquee-wrapper border-y border-white/10 bg-[#0E1218]/75 overflow-hidden py-4"
            aria-hidden="true"
          >
            <div className="marquee-track items-center gap-10">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
                (item, idx) => (
                  <span
                    key={`${item}-${idx}`}
                    className="inline-flex items-center gap-10 font-display text-lg sm:text-xl font-medium text-[#D0D5DD] whitespace-nowrap"
                  >
                    <span>{item}</span>
                    <span className="text-[#3B82F6]">·</span>
                  </span>
                )
              )}
            </div>
          </div>

          <section id="about" className="py-24">
            <div className="max-w-6xl mx-auto px-6">
              <div className="mb-12">
                <p className="text-sm font-mono text-[#60A5FA] mb-3">01. About</p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F2F4F8]">
                  Curious mind, steady drive.
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-7 space-y-5 text-base text-[#98A2B3] leading-relaxed">
                  {ABOUT_PARAGRAPHS.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}

                  <div className="pt-3">
                    <h3 className="font-display text-base font-semibold text-[#F2F4F8] mb-3">
                      Recent engineering highlights
                    </h3>
                    <ul className="space-y-2.5 text-sm sm:text-base text-[#D0D5DD]">
                      {ABOUT_HIGHLIGHTS.map((highlight) => (
                        <li key={highlight} className="flex gap-3">
                          <span className="text-[#60A5FA] font-mono shrink-0">–</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10 self-start">
                  {STRENGTHS.map((item, idx) => {
                    const Icon = STRENGTH_ICONS[idx % STRENGTH_ICONS.length];
                    return (
                      <div key={item.title} className="py-6 first:pt-5 last:pb-5 flex gap-4">
                        <div className="w-10 h-10 rounded-lg border border-white/10 bg-[#12161D] flex items-center justify-center shrink-0 text-[#60A5FA]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-semibold text-[#F2F4F8]">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#98A2B3] leading-relaxed mt-1">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          <section id="skills" className="py-24 border-t border-white/10">
            <div className="max-w-6xl mx-auto px-6">
              <div className="mb-12">
                <p className="text-sm font-mono text-[#60A5FA] mb-3">02. Skills</p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F2F4F8]">
                  Technical and professional foundations.
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.title}
                    className="rounded-2xl border border-white/10 bg-[#12161D] p-7 flex flex-col"
                  >
                    <h3 className="font-display text-xl font-semibold text-[#F2F4F8]">
                      {group.title}
                    </h3>
                    <p className="text-sm text-[#98A2B3] leading-relaxed mt-2 mb-6">
                      {group.description}
                    </p>
                    <ul className="mt-auto divide-y divide-white/8 border-t border-white/8">
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="py-2.5 text-sm text-[#D0D5DD] font-medium"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="projects" className="py-24 border-t border-white/10">
            <div className="max-w-6xl mx-auto px-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
                <div>
                  <p className="text-sm font-mono text-[#60A5FA] mb-3">03. Projects</p>
                  <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F2F4F8]">
                    Selected work.
                  </h2>
                </div>

                <div
                  className="inline-flex items-center p-1 rounded-lg bg-[#12161D] border border-white/10 self-start sm:self-auto"
                  role="tablist"
                  aria-label="Filter projects by discipline"
                >
                  {FILTER_OPTIONS.map((option) => {
                    const active = activeFilter === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveFilter(option.id)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#2563EB] text-white'
                            : 'text-[#98A2B3] hover:text-[#F2F4F8]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-6">
                {filteredProjects.map((project, idx) => {
                  const isFeatured = activeFilter === 'all' && idx === 0;
                  return (
                    <article
                      key={project.id}
                      className="rounded-2xl border border-white/10 bg-[#12161D] hover:border-white/25 transition-colors duration-200 overflow-hidden"
                    >
                      <div
                        className={`grid grid-cols-1 ${
                          isFeatured ? 'lg:grid-cols-12' : 'md:grid-cols-12'
                        } gap-0`}
                      >
                        <div
                          className={`${
                            isFeatured ? 'lg:col-span-6' : 'md:col-span-7'
                          } p-6 sm:p-8 flex flex-col justify-between`}
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#98A2B3] mb-3">
                              <span className="text-[#60A5FA] tabular-nums">
                                {project.index}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{project.categoryLabel}</span>
                              <span aria-hidden="true">·</span>
                              <span>{project.role}</span>
                            </div>

                            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F2F4F8] leading-snug mb-3">
                              {project.title}
                            </h3>

                            <p className="text-sm text-[#98A2B3] leading-relaxed mb-5">
                              {project.summary}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-mono text-[#98A2B3] mb-5">
                              {project.stack.join(' · ')}
                            </p>

                            <div className="flex flex-wrap items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                {project.hasSimulator ? (
                                  <>
                                    <Play className="w-3.5 h-3.5" />
                                    Open Case Study &amp; Simulator
                                  </>
                                ) : (
                                  <>
                                    View Case Study
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>

                        <div
                          className={`${
                            isFeatured ? 'lg:col-span-6' : 'md:col-span-5'
                          } p-5 sm:p-6 bg-[#0E1218] border-t md:border-t-0 md:border-l border-white/10 flex items-center justify-center`}
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="w-full text-left cursor-pointer group"
                            aria-label={`Inspect ${project.shortTitle} diagram and details`}
                          >
                            <div className="transition-transform duration-200 group-hover:scale-[1.015]">
                              <ProjectDiagram type={project.diagramType} />
                            </div>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <p className="text-xs text-[#98A2B3] mt-6">
                Source code and demo links will be added as repositories are published.
              </p>
            </div>
          </section>

          <section id="education" className="py-24 border-t border-white/10">
            <div className="max-w-6xl mx-auto px-6 space-y-20">
              <div>
                <p className="text-sm font-mono text-[#60A5FA] mb-3">04. Education</p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F2F4F8] mb-10">
                  Where I’m learning.
                </h2>

                <div className="rounded-2xl border border-white/10 bg-[#12161D] p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <p className="text-xs font-mono text-[#60A5FA] mb-2">
                      {EDUCATION.status} · {EDUCATION.period}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#F2F4F8]">
                      {EDUCATION.degree}
                    </h3>
                    <p className="text-base text-[#D0D5DD] mt-1">
                      {EDUCATION.major}
                    </p>
                    <p className="text-sm text-[#98A2B3] mt-1">
                      {EDUCATION.institution}
                    </p>
                  </div>
                  <div className="font-mono tabular-nums text-sm text-[#98A2B3] sm:text-right shrink-0">
                    <p className="text-[#F2F4F8] font-medium text-lg">{EDUCATION.period}</p>
                    <p>Undergraduate Track</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm font-mono text-[#60A5FA] mb-3">05. Certifications</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F2F4F8] mb-10">
                  Courses and certificates.
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {CERTIFICATIONS.map((cert) => (
                    <article
                      key={cert.title}
                      className="rounded-2xl border border-white/10 bg-[#12161D] p-6 flex flex-col justify-between"
                    >
                      <div>
                        <p className="text-xs font-mono text-[#60A5FA] mb-2">
                          {cert.issuer}
                        </p>
                        <h3 className="font-display text-lg font-semibold text-[#F2F4F8] leading-snug mb-2">
                          {cert.title}
                        </h3>
                        <p className="text-sm text-[#98A2B3] leading-relaxed">
                          {cert.detail}
                        </p>
                      </div>

                      {(cert.period || cert.highlightMetric) && (
                        <div className="mt-5 pt-4 border-t border-white/8 flex items-center justify-between gap-2 text-xs font-mono tabular-nums text-[#98A2B3]">
                          <span>{cert.period ?? 'Completed'}</span>
                          {cert.highlightMetric && (
                            <span className="text-[#F2F4F8] font-medium">
                              {cert.highlightMetric}
                            </span>
                          )}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <ContactSection />
        </main>

        <footer className="no-print border-t border-white/10 py-12 bg-[#090B0E]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
              <div>
                <p className="font-display text-lg font-semibold text-[#F2F4F8]">
                  {PROFILE.name}
                </p>
                <p className="text-sm text-[#98A2B3] mt-1">
                  {PROFILE.roleLine}
                </p>
              </div>

              <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#98A2B3]" aria-label="Footer navigation">
                <a href="#home" className="hover:text-[#F2F4F8] transition-colors">Home</a>
                <a href="#about" className="hover:text-[#F2F4F8] transition-colors">About</a>
                <a href="#skills" className="hover:text-[#F2F4F8] transition-colors">Skills</a>
                <a href="#projects" className="hover:text-[#F2F4F8] transition-colors">Projects</a>
                <a href="#education" className="hover:text-[#F2F4F8] transition-colors">Education</a>
                <a href="#contact" className="hover:text-[#F2F4F8] transition-colors">Contact</a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F2F4F8] transition-colors"
                >
                  LinkedIn
                </a>
              </nav>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#98A2B3]">
              <span>© {currentYear} {PROFILE.name}</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-[#F2F4F8] transition-colors"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>
        </footer>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </div>
    </div>
  );
}
