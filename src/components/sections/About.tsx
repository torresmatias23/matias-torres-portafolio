import { useState } from 'react';
import { academicProfile } from '../../data/profile';
import GlassCard from '../ui/GlassCard';
import SectionTitle from '../ui/SectionTitle';

const profileImage = '/images/profile/matias-torres-perfil.webp';
const hasProfileImage = Object.keys(import.meta.glob('/public/images/profile/*')).some((path) => path.endsWith('/matias-torres-perfil.webp'));

function ProfilePreview() {
  const [showPhoto, setShowPhoto] = useState(hasProfileImage);

  return (
    <GlassCard className="mx-auto flex w-full max-w-sm flex-col items-center justify-center p-6 text-center lg:mx-0">
      <div className="flex h-36 w-36 shrink-0 items-center justify-center overflow-hidden rounded-full border border-cyan-200/20 bg-cyan-200/5 sm:h-40 sm:w-40">
        {showPhoto ? (
          <img
            src={profileImage}
            alt="Fotografía de Matías Torres"
            width={1000}
            height={1177}
            loading="lazy"
            className="h-full w-full origin-top scale-150 object-cover object-[50%_20%]"
            onError={() => setShowPhoto(false)}
          />
        ) : (
          <span className="text-4xl font-black tracking-wide text-cyan-100">MT</span>
        )}
      </div>
      <p className="mt-5 text-lg font-bold text-white">Matías Torres</p>
      <p className="mt-1 text-sm leading-6 text-slate-300">
        {academicProfile.qualification}
      </p>
      <h3 className="mt-5 text-sm font-semibold text-cyan-100">
        Formación académica · {academicProfile.institution}
      </h3>
      <dl className="mt-2 space-y-1 text-sm leading-6 text-slate-300">
        {academicProfile.details.map(([label, value]) => (
          <div key={label}>
            <dt className="inline">{label}: </dt>
            <dd className="inline">{value}</dd>
          </div>
        ))}
      </dl>
    </GlassCard>
  );
}

function About() {
  return (
    <section id="sobre-mi" className="section-shell pt-10 lg:pt-14">
      <SectionTitle
        eyebrow="Perfil"
        title="Sobre mí"
        description="Perfil profesional orientado a desarrollo, tecnología y resolución de problemas reales."
      />

      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.9fr_1.5fr] lg:items-stretch">
        <ProfilePreview />

        <GlassCard className="p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-100/80">
            Matías Andrés Torres Troncoso
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">
            Soy egresado de Ingeniería en Informática de Duoc UC, con mi proceso académico y práctica profesional finalizados, actualmente a la espera de la emisión de mi título profesional.
          </p>
          <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
            Me interesa el desarrollo de software, las aplicaciones web y móviles, la automatización de procesos, la inteligencia artificial y las tecnologías cloud.
          </p>
          <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
            Durante mi formación he desarrollado proyectos académicos, personales y profesionales, utilizando diferentes lenguajes, frameworks y herramientas para construir soluciones digitales funcionales, escalables y orientadas a las necesidades de los usuarios.
          </p>
          <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
            Me caracterizo por mi responsabilidad, autonomía, capacidad de aprendizaje y compromiso con la mejora continua. Actualmente cuento con disponibilidad inmediata para incorporarme a un equipo de desarrollo y continuar creciendo profesionalmente.
          </p>
        </GlassCard>
      </div>
    </section>
  );
}

export default About;
