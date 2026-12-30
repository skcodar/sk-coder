import React, { useState } from 'react';
import ProjectGrid from '../components/projects/ProjectGrid';
import { projects } from '../data/projects';

const categories = ['All projects', 'Java', 'Web'];

export default function ProjectsPage() {
  const [category, setCategory] = useState('All projects');
  const visibleProjects = category === 'All projects'
    ? projects
    : projects.filter(project => project.category === category);

  return (
    <main className="mx-auto max-w-[1440px] w-full flex-1 px-5 py-10 sm:px-8 lg:px-14 xl:px-16">
      <p className="text-[10px] font-semibold tracking-[0.18em] text-violet-600">THE PROJECT COLLECTION</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">My projects</h1>
      <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
        Websites, Java applications, and useful tools. A collection of things I’ve built while turning ideas into working projects.
      </p>
      <div className="mt-7 mb-7 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2" role="group" aria-label="Filter projects">
          {categories.map(value => (
            <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)} className={`min-h-10 cursor-pointer rounded-lg border px-4 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 ${category === value ? 'border-violet-600 bg-violet-600 text-white' : 'border-slate-200 bg-white text-slate-500 hover:border-violet-200 hover:text-violet-600'}`}>
              {value}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-400" role="status">{visibleProjects.length} projects</p>
      </div>
      <ProjectGrid projects={visibleProjects} />
    </main>
  );
}
