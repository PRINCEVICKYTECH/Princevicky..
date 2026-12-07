import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/studioData';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Web Development',
  'Brand Design',
  'Print & Editorial',
  'Portrait Craft',
];

function EditorialSpecimenVisual({
  variant,
  title,
}: {
  variant: NonNullable<PortfolioProject['visualVariant']>;
  title: string;
}) {
  if (variant === 'school') {
    return (
      <div
        aria-label={title}
        className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EEF5FF] via-[#DCE9FC] to-[#C8DDFB] p-6"
      >
        <div className="flex h-full w-full flex-col justify-between rounded-xl border border-[#BBD2F7] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E6EEFA] pb-3">
            <span className="font-mono text-[11px] font-medium tracking-wider text-[#1E40AF] uppercase">
              Order of Program
            </span>
            <span className="font-mono text-[11px] text-[#5A7099] tabular-nums">
              24 Pages · A5
            </span>
          </div>
          <div className="space-y-2.5 py-2">
            <div className="h-2.5 w-3/4 rounded bg-[#0A2066]" />
            <div className="h-2 w-1/2 rounded bg-[#93C5FD]" />
            <div className="mt-3 grid grid-cols-2 gap-3 pt-2">
              <div className="border-t border-[#DCE6F7] pt-2">
                <div className="h-1.5 w-12 rounded bg-[#1D4ED8]/70" />
                <div className="mt-1.5 h-1.5 w-full rounded bg-[#DCE6F7]" />
              </div>
              <div className="border-t border-[#DCE6F7] pt-2">
                <div className="h-1.5 w-14 rounded bg-[#1D4ED8]/70" />
                <div className="mt-1.5 h-1.5 w-full rounded bg-[#DCE6F7]" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] font-medium text-[#3B4E73]">
            <span>Inauguration Edition</span>
            <span className="text-[#1D4ED8]">Press Ready</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'poster') {
    return (
      <div
        aria-label={title}
        className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#071642] via-[#0F2F84] to-[#1E56C4] p-6"
      >
        <div className="flex h-full w-44 flex-col justify-between rounded-lg border border-white/25 bg-white/10 p-4 text-white backdrop-blur-sm">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#BFDBFE] uppercase">
            Celebration
          </span>
          <div>
            <div className="text-lg font-bold tracking-tight">Milestone</div>
            <div className="mt-1 h-[1px] w-10 bg-white/60" />
            <p className="mt-2 text-[11px] leading-snug text-white/80">
              A2 Print Poster &amp; Mobile Invitation
            </p>
          </div>
          <span className="font-mono text-[10px] text-[#93C5FD]">
            300 DPI · HTML Invite
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={title}
      className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F4F8FF] via-[#E5EFFD] to-[#D1E3FC] p-6"
    >
      <div className="grid h-full w-full grid-cols-3 gap-2.5">
        <div className="rounded-lg bg-gradient-to-b from-[#0A2066] to-[#1D4ED8] p-3 text-white">
          <span className="font-mono text-[10px] text-[#BFDBFE]">01</span>
          <div className="mt-8 text-xs font-semibold">Color Balance</div>
        </div>
        <div className="rounded-lg border border-[#C7D8F4] bg-white p-3 text-[#0A1633]">
          <span className="font-mono text-[10px] text-[#5A7099]">02</span>
          <div className="mt-8 text-xs font-semibold">Fabric Detail</div>
        </div>
        <div className="rounded-lg bg-gradient-to-b from-[#15429E] to-[#3B82F6] p-3 text-white">
          <span className="font-mono text-[10px] text-[#DBEAFE]">03</span>
          <div className="mt-8 text-xs font-semibold">Studio Print</div>
        </div>
      </div>
    </div>
  );
}

export function ProjectShowcase() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="border-t border-[#E2ECFA] bg-gradient-to-b from-white to-[#F4F8FF] py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-widest text-[#1D4ED8] uppercase">
              Selected Work
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance text-[#0A1633] sm:text-4xl">
              Web platforms, brand identities, and print publications.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#DCE6F7] bg-[#F4F8FF] p-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    active
                      ? 'bg-gradient-to-r from-[#0A2066] to-[#1D4ED8] text-white shadow-sm'
                      : 'text-[#3B4E73] hover:bg-white hover:text-[#0A1633]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE6F7] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#93C5FD] hover:shadow-[0_18px_40px_rgba(11,34,107,0.08)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF4FD]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <EditorialSpecimenVisual
                    variant={project.visualVariant || 'school'}
                    title={project.title}
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#425475]">
                    <span className="text-[#1D4ED8]">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold tracking-tight text-[#0A1633]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#425475]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#EDF3FC] pt-4">
                  <span className="truncate pr-3 text-xs text-[#5A7099]">
                    {project.deliverables}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1 text-xs font-semibold whitespace-nowrap text-[#0B226B] transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    Inspect
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061238]/70 p-4 backdrop-blur-sm sm:p-6"
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#DCE6F7] bg-white p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE6F7] bg-white text-[#0A1633] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 text-xs font-medium text-[#425475]">
              <span className="text-[#1D4ED8]">{selectedProject.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {selectedProject.year}
              </span>
              <span aria-hidden="true">·</span>
              <span>{selectedProject.client}</span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-2 pr-12 text-2xl font-bold tracking-tight text-[#0A1633]"
            >
              {selectedProject.title}
            </h3>

            <div className="mt-5 aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#DCE6F7] bg-[#F4F8FF]">
              {selectedProject.image ? (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt || selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <EditorialSpecimenVisual
                  variant={selectedProject.visualVariant || 'school'}
                  title={selectedProject.title}
                />
              )}
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#3B4E73]">
              <p>{selectedProject.summary}</p>
              <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#E2ECFA] bg-[#F7FAFF] p-4 sm:grid-cols-2">
                <div>
                  <span className="block text-xs font-semibold text-[#1D4ED8]">
                    Deliverables
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[#0A1633]">
                    {selectedProject.deliverables}
                  </span>
                </div>
                <div>
                  <span className="block text-xs font-semibold text-[#1D4ED8]">
                    Result
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[#0A1633]">
                    {selectedProject.outcome}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="min-h-[42px] rounded-lg border border-[#DCE6F7] px-5 text-sm font-medium text-[#3B4E73] hover:bg-[#F4F8FF]"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setSelectedProject(null)}
                className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-gradient-to-r from-[#091E5E] to-[#2563EB] px-5 text-sm font-semibold text-white"
              >
                Request Similar Project
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
