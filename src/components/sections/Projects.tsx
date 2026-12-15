import { useState } from 'react';
import { projects, type Project, type ProjectVideo } from '../../data/projects';
import ButtonLink from '../ui/ButtonLink';
import GlassCard from '../ui/GlassCard';
import ProjectVideoModal from '../ui/ProjectVideoModal';
import ProjectTechnicalDetails from '../ui/ProjectTechnicalDetails';
import SectionTitle from '../ui/SectionTitle';
import ScreenshotCarousel from '../ui/ScreenshotCarousel';
import SolutionGalleryPreview from '../ui/SolutionGalleryPreview';

function VideoAction({ name, video }: { name: string; video: ProjectVideo }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Ver presentación de ${name}`}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-cyan-200/25 bg-cyan-200/10 px-4 py-2 text-sm font-semibold text-cyan-100 transition-colors hover:bg-cyan-200/20"
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          setIsOpen(true);
        }}
      >
        <span
          aria-hidden="true"
          className="border-y-[6px] border-l-[10px] border-y-transparent border-l-current"
        />
        Ver presentación
      </button>
      {isOpen && <ProjectVideoModal projectName={name} video={video} onClose={() => setIsOpen(false)} />}
    </>
  );
}

function ProjectCard({ project, className = '' }: { project: Project; className?: string }) {
  const isFeatured = project.featured === true;

  return (
    <GlassCard
      className={`flex h-full flex-col overflow-hidden ${
        isFeatured ? 'ring-1 ring-inset ring-cyan-300/20' : ''
      } ${className}`}
    >
      <div className="min-w-0">
        {project.solutionGallery ? (
          <SolutionGalleryPreview images={project.solutionGallery} />
        ) : (
          <ScreenshotCarousel
            images={project.screenshots}
            labels={project.screenshotLabels}
            projectName={project.name}
            previewFit={project.previewFit}
            previewFrame={project.previewFrame}
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 pt-2">
        {project.type ? (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100/75">
            {project.type}
          </p>
        ) : null}

        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-2xl font-bold text-white">{project.name}</h3>
            {project.video && <VideoAction name={project.name} video={project.video} />}
            {isFeatured ? (
              <span className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-100">
                Proyecto destacado
              </span>
            ) : null}
          </div>
          <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-100">
            {project.status}
          </span>
        </div>

        <p className="mt-4 leading-7 text-slate-300">{project.description}</p>

        {project.technicalDetails && (
          <ProjectTechnicalDetails projectName={project.name} details={project.technicalDetails} />
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
            >
              {technology}
            </span>
          ))}
        </div>

        {(project.demoUrl || project.repositoryUrl) && (
          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            {project.demoUrl && (
              <ButtonLink
                href={project.demoUrl}
                target="_blank"
                aria-label={`Ver demo de ${project.name}`}
              >
                Ver demo
              </ButtonLink>
            )}
            {project.repositoryUrl && (
              <ButtonLink
                href={project.repositoryUrl}
                target="_blank"
                variant="ghost"
                aria-label={`Ver repositorio de ${project.name} en GitHub`}
              >
                Ver repositorio
              </ButtonLink>
            )}
          </div>
        )}
      </div>
    </GlassCard>
  );
}

function Projects() {
  return (
    <section id="proyectos" className="section-shell pt-12 lg:pt-16">
      <SectionTitle
        eyebrow="Trabajo"
        title="Proyectos destacados"
        description="Aplicaciones web y móviles, integración de sistemas y decisiones técnicas en proyectos profesionales, académicos y personales."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            className={
              projects.length % 2 === 1 && index === projects.length - 1
                ? 'md:col-span-2 md:mx-auto md:w-[calc(50%_-_0.75rem)]'
                : ''
            }
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
