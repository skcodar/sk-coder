import React from 'react';
import ProjectCard from './ProjectCard';

export default function ProjectGrid({ projects }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map(project => <ProjectCard key={project.id} project={project} />)}
    </div>
  );
}
