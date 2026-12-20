import { useRef, useState, type PointerEvent } from 'react'
import {
  ArrowLeft,
  Award,
  Briefcase,
  Bot,
  BrainCircuit,
  ChevronDown,
  CloudLightning,
  Code2,
  ExternalLink,
  FileDown,
  GitBranch,
  Mail,
  Map as MapIcon,
  MapPin,
  Palette,
  Phone,
  Server,
  Database,
  type LucideIcon,
  Webhook,
} from 'lucide-react'
import {
  SiFigma,
  SiGit,
  SiGooglegemini,
  SiHtml5,
  SiLaravel,
  SiLinux,
  SiMysql,
  SiNginx,
  SiNodedotjs,
  SiPhp,
  SiPm2,
  SiPostgresql,
  SiPrisma,
  SiPwa,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiWhatsapp,
} from 'react-icons/si'
import type { IconType } from 'react-icons'
import { portfolio } from '../../data/portfolio'
import { useSceneStore } from '../../store/useSceneStore'
import { playClickSound } from '../../utils/soundManager'
import type {
  InteractiveTarget,
  PortfolioCertificate,
  PortfolioExperience,
  PortfolioProject,
  ProfileLink,
  ProfileLinkKind,
  SkillGroupIcon,
  ExperienceType,
} from '../../types/portfolio'

const headings: Record<InteractiveTarget, { title: string; eyebrow: string }> = {
  monitor: { title: 'Proyek & Studi Kasus', eyebrow: 'Pilihan karya' },
  corkboard: { title: 'Sertifikat & Pencapaian', eyebrow: 'Galeri pencapaian' },
  phone: { title: 'Tentang Saya', eyebrow: 'Profil singkat' },
  server: {
    title: 'Keahlian & Teknologi',
    eyebrow: 'Perangkat yang digunakan',
  },
  map: { title: 'Pengalaman', eyebrow: 'Pengalaman & Kolaborasi' },
}

const experienceTypeStyles: Record<ExperienceType, string> = {
  Kepemimpinan: 'border-amber-200/20 bg-amber-200/10 text-amber-100',
  'Proyek Klien': 'border-cyan-200/20 bg-cyan-200/10 text-cyan-100',
  Freelance: 'border-indigo-200/20 bg-indigo-200/10 text-indigo-100',
  Kompetisi: 'border-emerald-200/20 bg-emerald-200/10 text-emerald-100',
}

const skillIcons: Record<SkillGroupIcon, LucideIcon> = {
  frontend: Code2,
  backend: Database,
  tools: Server,
  design: Palette,
  ai: BrainCircuit,
  api: Webhook,
}

const brandSkillIcons: Record<string, IconType> = {
  React: SiReact,
  Vite: SiVite,
  TypeScript: SiTypescript,
  'Tailwind CSS': SiTailwindcss,
  'HTML5 Canvas': SiHtml5,
  PWA: SiPwa,
  Laravel: SiLaravel,
  PHP: SiPhp,
  'Node.js': SiNodedotjs,
  Prisma: SiPrisma,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  Python: SiPython,
  'Google Gemini LLM': SiGooglegemini,
  'WhatsApp API': SiWhatsapp,
  'Linux VPS': SiLinux,
  Nginx: SiNginx,
  PM2: SiPm2,
  Git: SiGit,
  Figma: SiFigma,
  FigJam: SiFigma,
}

const systemSkillIcons: Record<string, LucideIcon> = {
  'Machine Learning': BrainCircuit,
  'Random Forest': GitBranch,
  GIS: MapIcon,
  'REST API': Webhook,
  'API BMKG': CloudLightning,
  Chatbot: Bot,
}

const brandSkillColors: Record<string, string> = {
  React: '#61dafb',
  Vite: '#8b7bff',
  TypeScript: '#3178c6',
  'Tailwind CSS': '#38bdf8',
  'HTML5 Canvas': '#e34f26',
  PWA: '#5a0fc8',
  Laravel: '#ff2d20',
  PHP: '#8993be',
  'Node.js': '#68a063',
  Prisma: '#8b9cf7',
  MySQL: '#5f9ec4',
  PostgreSQL: '#6994d1',
  Python: '#ffd43b',
  'Google Gemini LLM': '#a78bfa',
  'WhatsApp API': '#25d366',
  'Linux VPS': '#f6c744',
  Nginx: '#00a650',
  PM2: '#c084fc',
  Git: '#f05032',
  Figma: '#f24e1e',
  FigJam: '#f24e1e',
}

const profileIcons: Record<ProfileLinkKind, LucideIcon> = {
  github: Code2,
  linkedin: ExternalLink,
  email: Mail,
  phone: Phone,
  cv: FileDown,
}

function CertificateImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false)

  if (failed) return null

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="max-h-[28rem] w-full rounded-xl border border-white/10 bg-white/[0.03] object-contain"
    />
  )
}

function TechnologyBadge({ technology }: { technology: string }) {
  const BrandIcon = brandSkillIcons[technology]
  const SystemIcon = systemSkillIcons[technology]

  return (
    <li className="group inline-flex items-center gap-1.5 rounded-full border border-sky-300/15 bg-sky-300/8 px-3 py-1.5 text-sm text-sky-100">
      {BrandIcon ? (
        <BrandIcon
          aria-hidden="true"
          className="size-3.5 shrink-0 opacity-80 transition-opacity group-hover:opacity-100"
          style={{ color: brandSkillColors[technology] }}
        />
      ) : SystemIcon ? (
        <SystemIcon
          aria-hidden="true"
          className="size-3.5 shrink-0 text-slate-400 transition-colors group-hover:text-sky-200"
        />
      ) : null}
      {technology}
    </li>
  )
}

function AboutHologram({ visible }: { visible: boolean }) {
  const visibilityClass = visible ? 'is-visible' : ''

  return (
    <>
      <div
        aria-hidden="true"
        className={`about-hologram-backdrop pointer-events-none fixed bottom-20 left-[25vw] top-auto z-[14] hidden aspect-video w-[clamp(40rem,75vw,80rem)] -translate-x-1/2 xl:block ${visibilityClass}`}
      />
      <div
        aria-hidden="true"
        className={`about-hologram pointer-events-none fixed bottom-20 left-[25vw] top-auto z-[15] hidden w-[clamp(40rem,75vw,80rem)] -translate-x-1/2 mix-blend-screen xl:block ${visibilityClass}`}
      >
        <svg aria-hidden="true" className="absolute size-0">
          <defs>
            <filter id="about-hologram-alpha" colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 1.4 0.5 0 -0.14"
              />
            </filter>
          </defs>
        </svg>
        <img
          src="/hologram.gif"
          alt=""
          className="h-auto max-h-dvh w-full object-contain object-bottom"
          style={{ filter: 'url(#about-hologram-alpha)' }}
        />
      </div>
    </>
  )
}

function ActionLink({
  label,
  url,
}: {
  label: string
  url: string | null
}) {
  const className =
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition'

  if (!url) {
    return (
      <span
        aria-disabled="true"
        title={`${label} belum tersedia`}
        className={`${className} cursor-not-allowed border-white/8 bg-white/[0.03] text-slate-500`}
      >
        {label}
        <span className="text-[10px] text-slate-600">Belum tersedia</span>
      </span>
    )
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className={`${className} border-sky-300/20 bg-sky-300/10 text-sky-100 hover:bg-sky-300/20`}
    >
      {label}
      <ExternalLink size={13} aria-hidden="true" />
    </a>
  )
}

function ProjectCard({ project }: { project: PortfolioProject }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
      <button
        type="button"
        aria-expanded={expanded}
        className="flex w-full flex-col gap-2 p-4 text-left transition hover:bg-white/[0.04] sm:flex-row sm:items-start sm:justify-between"
        onClick={() => setExpanded((current) => !current)}
      >
        <span className="flex w-full min-w-0 items-start gap-3 sm:w-auto">
          <img
            src={project.logo}
            alt=""
            aria-hidden="true"
            className="size-14 shrink-0 rounded-lg bg-white p-2 object-contain"
          />
          <span className="min-w-0">
            <span className="block text-base font-medium text-slate-100">
              {project.name}
            </span>
            <span className="mt-1 block text-sm leading-5 text-slate-400 sm:text-base sm:leading-7">
              {project.summary}
            </span>
          </span>
        </span>
        <span className="flex w-full shrink-0 items-center justify-between gap-2 sm:w-[44%] sm:justify-end">
          <span className="min-w-0 max-w-full whitespace-normal break-words rounded-full border border-amber-200/20 bg-amber-200/10 px-2.5 py-1 text-center text-xs font-semibold leading-4 text-amber-100">
            {project.status}
          </span>
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={`text-slate-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
          />
        </span>
      </button>
      {expanded && (
        <div className="space-y-4 border-t border-white/8 px-5 pb-5 pt-4">
          {(project.role || project.year) && (
            <div className="grid grid-cols-2 gap-3 text-sm">
              {project.role && (
                <div>
                  <p className="text-slate-500">Peran</p>
                  <p className="mt-1 text-slate-200">{project.role}</p>
                </div>
              )}
              {project.year && (
                <div>
                  <p className="text-slate-500">Tahun</p>
                  <p className="mt-1 text-slate-200">{project.year}</p>
                </div>
              )}
            </div>
          )}
          <div>
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-300">
              Highlights
            </h4>
            <ul className="space-y-1.5">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-2 text-sm leading-6 text-slate-400"
                >
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-300" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-300">
              Tech stack
            </h4>
            <ul className="flex flex-wrap gap-2">
              {project.techStack.map((technology) => (
                <li
                  key={technology}
                  className="rounded-full border border-sky-300/15 bg-sky-300/8 px-3 py-1.5 text-sm text-sky-100"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </div>
          {(project.demoUrl || project.repoUrl) && (
            <div className="flex flex-wrap gap-2">
              {project.demoUrl && (
                <ActionLink label="Live Demo" url={project.demoUrl} />
              )}
              {project.repoUrl && (
                <ActionLink label="Source Code" url={project.repoUrl} />
              )}
            </div>
          )}
        </div>
      )}
    </article>
  )
}

function CertificateCard({
  certificate,
}: {
  certificate: PortfolioCertificate
}) {
  const [expanded, setExpanded] = useState(false)
  const badgeStyles: Record<PortfolioCertificate['category'], string> = {
    'Juara 1': 'border-amber-300/30 bg-amber-300/15 text-amber-200',
    'Juara 3': 'border-orange-300/25 bg-orange-400/10 text-orange-200',
    'Finalis Nasional': 'border-cyan-300/25 bg-cyan-300/10 text-cyan-100',
    Pelatihan: 'border-violet-300/20 bg-violet-300/8 text-violet-100',
    Workshop: 'border-indigo-300/20 bg-indigo-300/8 text-indigo-100',
  }

  return (
    <article className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
      <button
        type="button"
        aria-expanded={expanded}
        className="flex w-full items-start justify-between gap-3 p-4 text-left transition hover:bg-white/[0.04]"
        onClick={() => setExpanded((current) => !current)}
      >
        <span className="min-w-0">
          <span className="block text-base font-medium text-slate-100">
            {certificate.name}
          </span>
          <span className="mt-1 block text-base text-slate-400">
            {certificate.issuer} · {certificate.date}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-2">
          <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${badgeStyles[certificate.category]}`}>
            {(certificate.category === 'Juara 1' ||
              certificate.category === 'Juara 3') && (
              <Award size={12} className="mr-1 inline-block" aria-hidden="true" />
            )}
            {certificate.category}
          </span>
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={`text-slate-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
          />
        </span>
      </button>
      {expanded && (
        <div className="space-y-4 border-t border-white/8 px-5 pb-5 pt-4">
          <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div>
              <p className="text-slate-500">Penerbit</p>
              <p className="mt-1 text-slate-200">{certificate.issuer}</p>
            </div>
            <div>
              <p className="text-slate-500">Kategori</p>
              <p className="mt-1 text-slate-200">{certificate.category}</p>
            </div>
            <div>
              <p className="text-slate-500">Tanggal</p>
              <p className="mt-1 text-slate-200">{certificate.date}</p>
            </div>
            {certificate.certificateNumber && (
              <div>
                <p className="text-slate-500">Nomor Sertifikat</p>
                <p className="mt-1 text-slate-200">
                  {certificate.certificateNumber}
                </p>
              </div>
            )}
          </div>
          <p className="text-base leading-7 text-slate-400">
            {certificate.description}
          </p>
          <CertificateImage
            src={certificate.image}
            alt={`Sertifikat ${certificate.name}`}
          />
        </div>
      )}
    </article>
  )
}

function ProfileAction({ link }: { link: ProfileLink }) {
  const Icon = profileIcons[link.kind]
  const className =
    'inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2.5 text-sm transition'

  if (!link.url) {
    return (
      <span
        aria-disabled="true"
        title={`${link.label}: tautan belum ditambahkan`}
        className={`${className} cursor-not-allowed border-white/8 bg-white/[0.03] text-slate-500`}
      >
        <Icon size={15} aria-hidden="true" />
        {link.label}
        <span className="text-[10px] text-slate-600">Segera</span>
      </span>
    )
  }

  if (link.kind === 'cv') {
    return (
      <a
        href={link.url}
        download
        className={`${className} border-amber-200/20 bg-amber-200/10 text-amber-100 hover:bg-amber-200/15`}
      >
        <Icon size={15} aria-hidden="true" />
        {link.label}
      </a>
    )
  }

  const isEmail = link.kind === 'email'
  const isPhone = link.kind === 'phone'
  return (
    <a
      href={
        isEmail
          ? `mailto:${link.url}`
          : isPhone
            ? `tel:${link.url}`
            : link.url
      }
      target={isEmail || isPhone ? undefined : '_blank'}
      rel={isEmail || isPhone ? undefined : 'noreferrer'}
      className={`${className} border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/10`}
    >
      <Icon size={15} aria-hidden="true" />
      {link.label}
      {!isEmail && !isPhone && (
        <ExternalLink size={12} aria-hidden="true" />
      )}
    </a>
  )
}

function ExperienceCard({ experience }: { experience: PortfolioExperience }) {
  return (
    <article className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-slate-100">
            {experience.role}
          </h3>
          <p className="mt-1 text-sm font-medium text-amber-100/90">
            {experience.organization}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <span className="text-sm font-semibold text-slate-300">
            {experience.period}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${experienceTypeStyles[experience.type]}`}
          >
            <Briefcase size={12} aria-hidden="true" />
            {experience.type}
          </span>
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-300">
        {experience.summary}
      </p>
      <ul className="mt-3 space-y-2">
        {experience.highlights.map((highlight) => (
          <li
            key={highlight}
            className="flex gap-2 text-sm leading-6 text-slate-400"
          >
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-300" />
            {highlight}
          </li>
        ))}
      </ul>
    </article>
  )
}

function DetailBody({ target }: { target: InteractiveTarget }) {
  switch (target) {
    case 'monitor':
      return (
        <div className="space-y-3">
          {portfolio.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )
    case 'corkboard':
      return (
        <div className="space-y-3">
          {portfolio.certificates.map((certificate) => (
            <CertificateCard key={certificate.id} certificate={certificate} />
          ))}
        </div>
      )
    case 'phone':
      return (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-slate-100">
              {portfolio.profile.name}
            </h3>
            <p className="mt-1 text-base text-amber-200">
              {portfolio.profile.role} · {portfolio.profile.organization}
            </p>
            {portfolio.profile.summary.map((paragraph, index) => (
              <p
                key={paragraph}
                className={`${index > 0 ? 'mt-3' : ''} text-base leading-7 text-slate-300`}
              >
                {paragraph}
              </p>
            ))}
            <p className="mt-3 flex items-center gap-2 text-base text-slate-400">
              <MapPin size={15} aria-hidden="true" />
              {portfolio.profile.location}
            </p>
          </div>
          <div>
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-300">
              Fokus & minat
            </h4>
            <ul className="flex flex-wrap gap-2">
              {portfolio.profile.interests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-amber-200/15 bg-amber-200/8 px-3 py-1.5 text-sm text-amber-100"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-2">
            {portfolio.profile.links.map((link) => (
              <ProfileAction key={link.kind} link={link} />
            ))}
          </div>
        </div>
      )
    case 'server':
      return (
        <div className="space-y-4">
          {portfolio.skillGroups.map((group) => {
            const Icon = skillIcons[group.icon]
            return (
              <section
                key={group.id}
                className="rounded-xl border border-white/8 bg-white/[0.035] p-5"
              >
                <h3 className="mb-3 flex items-center gap-2 text-base font-medium text-slate-200">
                  <Icon size={16} className="text-sky-200" aria-hidden="true" />
                  {group.name}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <TechnologyBadge key={skill} technology={skill} />
                  ))}
                </ul>
              </section>
            )
          })}
        </div>
      )
    case 'map':
      return (
        <div className="space-y-3">
          {portfolio.experiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      )
  }
}

export function DetailModal() {
  const activeTarget = useSceneStore((state) => state.activeTarget)
  const cameraTransitioning = useSceneStore(
    (state) => state.cameraTransitioning,
  )
  const setActiveTarget = useSceneStore((state) => state.setActiveTarget)
  const cardRef = useRef<HTMLDivElement>(null)

  const content =
    activeTarget === 'overview' ? null : headings[activeTarget]
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType === 'touch' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const card = cardRef.current
    if (!card) return

    const bounds = card.getBoundingClientRect()
    const horizontalPosition =
      (event.clientX - bounds.left) / bounds.width - 0.5
    const verticalPosition =
      (event.clientY - bounds.top) / bounds.height - 0.5

    card.style.setProperty(
      '--card-rotate-x',
      `${-verticalPosition * 5}deg`,
    )
    card.style.setProperty('--card-rotate-y', `${horizontalPosition * 5}deg`)
  }
  const resetCardTilt = () => {
    cardRef.current?.style.setProperty('--card-rotate-x', '0deg')
    cardRef.current?.style.setProperty('--card-rotate-y', '0deg')
  }

  return (
    <>
      <AboutHologram
        visible={activeTarget === 'phone' && !cameraTransitioning}
      />
      {content && activeTarget !== 'overview' && (
        <section
          aria-labelledby="portfolio-detail-title"
          className="absolute inset-x-2 bottom-3 z-20 [perspective:1400px] md:inset-x-auto md:right-6 md:top-1/2 md:bottom-auto md:w-[min(50vw,52rem)] md:-translate-y-1/2"
        >
          <div
            ref={cardRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={resetCardTilt}
            className="detail-modal-card relative flex h-[min(68dvh,42rem)] max-h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80 shadow-2xl shadow-black/30 backdrop-blur-2xl md:h-auto md:max-h-[80dvh]"
          >
            <header className="flex shrink-0 items-start justify-between gap-4 border-b border-white/8 bg-slate-950/30 px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-200/80">
                  {content.eyebrow}
                </p>
                <h2
                  id="portfolio-detail-title"
                  className="mt-1 text-xl font-semibold text-white"
                >
                  {content.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  playClickSound()
                  setActiveTarget('overview')
                }}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/10"
                aria-label="Kembali ke tampilan ruangan"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                Kembali
              </button>
            </header>
            <div className="detail-scroll min-h-0 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5 sm:py-5">
              <DetailBody target={activeTarget} />
            </div>
          </div>
        </section>
      )}
    </>
  )
}
