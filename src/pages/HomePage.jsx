import React from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/home/HeroSection';
import ProjectGrid from '../components/projects/ProjectGrid';
import { projects } from '../data/projects';

export default function HomePage() {
  return (
    <main className="flex-1">
      <HeroSection />
      <section className="mx-auto max-w-[1440px] w-full px-5 py-10 sm:px-8 lg:px-14 xl:px-16 lg:py-12" aria-labelledby="selected-projects-title">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] text-violet-600">SELECTED WORK</p>
            <h2 id="selected-projects-title" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">A few things I’ve built.</h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-slate-500">Real projects, a little curiosity, and plenty of hands-on learning.</p>
          </div>
          <Link to="/projects" className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-600 transition hover:border-violet-200 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600">
            View all {projects.length} projects <span className="ml-2" aria-hidden="true">↗</span>
          </Link>
        </div>
        <ProjectGrid projects={projects.slice(0, 3)} />
      </section>
    </main>
  );
}
