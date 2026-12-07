import { ChevronRight } from 'lucide-react'

function ProjectCard({ project, onOpen }) {
  const cover = project.screenshots[0]
  const visibleTech = project.techStack.slice(0, 3)
  const extraTechCount = project.techStack.length - visibleTech.length

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="group w-full rounded-lg border border-line bg-surface p-4 text-left transition-colors hover:border-accent hover:bg-surface/80"
    >
      {/* Baris utama: Mobile (align-items: flex-start) & Desktop (align-items: center) */}
      <div className="flex items-start gap-3.5 md:items-center md:gap-5">
        <img
          src={cover.src}
          alt={cover.alt}
          loading="lazy"
          width={cover.width}
          height={cover.height}
          className="h-[70px] w-[100px] shrink-0 rounded-md border border-line object-cover object-top md:h-20 md:w-[120px]"
        />

        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium uppercase tracking-[0.2em] text-muted">
            {project.context} · {project.type}
          </p>

          <span className="mt-1 block truncate font-display text-lg font-semibold tracking-tight md:text-xl">
            {project.name}
          </span>

          <p className="mt-1 truncate text-sm text-muted">
            {project.descriptionId}
          </p>
        </div>

        {/* Kanan (Desktop >=768px): tech stack max 3 + "+N" dan tombol Detail */}
        <div className="hidden shrink-0 items-center gap-4 md:flex">
          <ul
            className="flex items-center gap-1.5"
            aria-label={`Tech stack ${project.name}`}
          >
            {visibleTech.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted"
              >
                {tech}
              </li>
            ))}
            {extraTechCount > 0 && (
              <li className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">
                +{extraTechCount}
              </li>
            )}
          </ul>

          <span className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1 rounded-full border border-line px-4 text-sm font-medium text-accent transition-colors group-hover:border-accent group-hover:text-accent-hover">
            Detail
          </span>
        </div>
      </div>

      {/* Divider + Footer action bar (Mobile <768px) */}
      <div className="mt-3 border-t border-line pt-3 md:hidden">
        <div className="flex items-center gap-2">
          <span className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1 rounded-full border border-line px-4 text-sm font-medium text-accent transition-colors group-hover:border-accent group-hover:text-accent-hover">
            Details
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </button>
  )
}

export default ProjectCard
