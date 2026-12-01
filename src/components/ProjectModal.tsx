import { useEffect, useState } from 'react';
import { ArrowUpRight, Globe, X, Check } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquireSimilar: (project: ProjectItem) => void;
}

export function ProjectModal({ project, onClose, onInquireSimilar }: ProjectModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-zinc-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside modal */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
          <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 min-w-0">
            <span className="font-mono tabular-nums text-zinc-900">{project.index}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#2563EB] font-semibold truncate">{project.category}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline font-mono truncate">{project.domain}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project overview"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* High-res media preview */}
        <div className="relative aspect-[16/9] w-full bg-zinc-900 overflow-hidden">
          {!imageError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div
              className={`w-full h-full bg-gradient-to-br ${project.fallbackTone} flex flex-col items-center justify-center p-8 text-white`}
            >
              <Globe className="w-10 h-10 text-zinc-400 mb-3" />
              <span className="font-display text-3xl font-semibold">{project.title}</span>
              <span className="font-mono text-sm text-zinc-400 mt-1">{project.domain}</span>
            </div>
          )}
        </div>

        {/* Case study narrative */}
        <div className="p-6 sm:p-10 space-y-8">
          <div className="space-y-3">
            <p className="text-xs font-medium text-zinc-500">
              {project.productType} · {project.targetAudience} · {project.year}
            </p>
            <h2
              id="project-modal-title"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950"
            >
              {project.title}
            </h2>
            <p className="text-lg text-zinc-700 leading-relaxed max-w-2xl">
              {project.tagline}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-zinc-200">
            <div className="space-y-2.5">
              <h3 className="font-display text-base font-semibold text-zinc-950">
                Product Overview
              </h3>
              <p className="text-[15px] leading-relaxed text-zinc-600">
                {project.fullOverview}
              </p>
            </div>
            <div className="space-y-2.5">
              <h3 className="font-display text-base font-semibold text-zinc-950">
                Problem Solved
              </h3>
              <p className="text-[15px] leading-relaxed text-zinc-600">
                {project.problemSolved}
              </p>
            </div>
          </div>

          {/* Core capabilities */}
          <div className="pt-6 border-t border-zinc-200 space-y-4">
            <h3 className="font-display text-base font-semibold text-zinc-950">
              Core Capabilities Built
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {project.keyCapabilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-700 leading-relaxed">
                  <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical summary & action footer */}
          <div className="pt-6 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-zinc-500">
              <span className="font-semibold text-zinc-900">Architecture: </span>
              {project.stack.join(' · ')}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onInquireSimilar(project)}
                className="px-4 py-2.5 text-sm font-semibold text-zinc-900 border border-zinc-300 rounded-lg hover:border-zinc-950 hover:bg-zinc-50 transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                Build Something Similar
              </button>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap"
              >
                <span>Open {project.domain}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
