import type { TechnicalDetail } from '../../data/projects';

type ProjectTechnicalDetailsProps = {
  projectName: string;
  details: TechnicalDetail[];
};

export default function ProjectTechnicalDetails({ projectName, details }: ProjectTechnicalDetailsProps) {
  if (!details.length) return null;

  return (
    <details className="project-details mt-5">
      <summary className="cursor-pointer py-3 font-medium text-cyan-100 transition-colors hover:text-white">
        Detalles técnicos<span className="sr-only"> de {projectName}</span>
      </summary>
      <dl className="space-y-4 pb-5 pt-2 text-sm leading-6">
        {details.map(({ title, description, evidence }) => (
          <div key={title}>
            <dt className="font-semibold text-white">{title}</dt>
            <dd className="mt-1 text-slate-300">
              {description}
              {evidence && (
                <a
                  href={evidence.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block w-fit font-medium text-cyan-100 underline underline-offset-4 hover:text-white"
                >
                  {evidence.label}
                  <span className="sr-only"> (abre en otra pestaña)</span>
                </a>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
