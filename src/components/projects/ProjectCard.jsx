import React from 'react';

export default function ProjectCard({ project }) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition duration-200 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-900/5 motion-reduce:transform-none">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-100 bg-violet-50/60 p-4">
        <img
          src={project.image}
          alt={`${project.title} project screenshot`}
          loading="lazy"
          width="640"
          height="400"
          className="h-full w-full rounded-lg object-contain"
        />
        <span className="absolute top-3 left-3 rounded-full border border-white/80 bg-white/95 px-3 py-1 text-[10px] font-semibold text-violet-700 shadow-sm">
          {project.category} project
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-base font-semibold tracking-tight text-slate-900">{project.title}</h3>
        <p className="mt-2 text-xs leading-6 text-slate-500">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Project technologies">
          {project.tags.map(tag => (
            <li key={tag} className="rounded-md bg-slate-50 px-2 py-1 font-mono text-[9px] text-slate-500">{tag}</li>
          ))}
        </ul>
        <div className="mt-auto flex items-center gap-4 pt-6">
          {project.codeUrl && (
            <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" aria-label={`View code for ${project.title} (opens in a new tab)`} className="rounded text-xs font-semibold text-violet-600 transition hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600">
              View code <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Live preview of ${project.title} (opens in a new tab)`} className="rounded text-xs font-semibold text-violet-600 transition hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600">
              Live preview <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
