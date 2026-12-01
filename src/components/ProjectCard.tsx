import { useState } from 'react';
import { ArrowUpRight, Globe } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, featured = false, onSelect }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article
      className={`group flex flex-col bg-white border border-zinc-200 rounded-2xl overflow-hidden transition-colors duration-200 hover:border-zinc-400 ${
        featured ? 'lg:col-span-2' : ''
      }`}
    >
      {/* Visual container */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Inspect ${project.title} project overview`}
        className={`relative w-full overflow-hidden bg-zinc-900 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2563EB] ${
          featured ? 'aspect-[16/9] lg:aspect-[21/9]' : 'aspect-[4/3]'
        }`}
      >
        {!imageError ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${project.fallbackTone} flex flex-col items-center justify-center p-8 text-center text-white`}
          >
            <Globe className="w-8 h-8 text-zinc-400 mb-3" />
            <span className="font-display text-2xl font-semibold tracking-tight">
              {project.title}
            </span>
            <span className="font-mono text-xs text-zinc-400 mt-1">{project.domain}</span>
          </div>
        )}

        {/* Measured bottom contrast scrim for index & domain caption */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent pt-12 pb-4 px-5 flex items-end justify-between gap-4">
          <span className="font-mono text-xs text-zinc-200 tabular-nums tracking-tight truncate">
            {project.domain}
          </span>
          <span className="font-mono text-xs text-zinc-300 tabular-nums shrink-0">
            {project.index}
          </span>
        </div>
      </button>

      {/* Body content — generous padding >= inner gap, zero pill boxes */}
      <div className="flex flex-col flex-1 p-6 sm:p-7 gap-4">
        {/* Clean unboxed metadata row */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-zinc-500">
          <span className="text-[#2563EB] font-semibold">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.productType}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{project.year}</span>
          {project.isNew && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-zinc-900 font-semibold">Featured Release</span>
            </>
          )}
        </div>

        {/* Title & concise description */}
        <div className="space-y-2.5 flex-1">
          <h3 className="font-display text-2xl sm:text-[1.65rem] font-semibold tracking-tight text-zinc-950 leading-snug">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left hover:text-[#2563EB] transition-colors duration-150 cursor-pointer"
            >
              {project.title}
            </button>
          </h3>
          <p className="text-[15px] leading-relaxed text-zinc-600 max-w-3xl">
            {project.shortDescription}
          </p>
        </div>

        {/* Quiet unboxed capability summary */}
        <p className="text-xs text-zinc-500 pt-1 border-t border-zinc-100 leading-relaxed">
          {project.stack.join(' · ')}
        </p>

        {/* Functional dual actions */}
        <div className="flex items-center justify-between gap-4 pt-1">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-sm font-semibold text-zinc-900 hover:text-[#2563EB] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer py-1.5"
          >
            Read Case Overview
          </button>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 py-1.5"
          >
            <span>Visit Live Site</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
