import { lazy } from 'react'
import { ExternalLink, Github, Shield, BarChart3, Sparkles, CheckCircle2 } from 'lucide-react'
import { projects } from '../data/content'
import SafeViewport3D from '../components/three/SafeViewport3D'
import { HoloTiltCard, MagneticAction } from '../components/MagneticButton'
import SectionHeader from '../components/SectionHeader'

const ProjectScene = lazy(() => import('../scenes/ProjectScenes'))

const iconMap = {
  shield: Shield,
  chart: BarChart3,
  weave: Sparkles,
}

export default function Projects() {
  return (
    <section id="projects" className="wrap relative z-20 scroll-mt-24 py-24">
      <SectionHeader
        index="03"
        eyebrow="Selected Works"
        title="FEATURED"
        accent="PROJECTS"
        meta="Interactive 3D Showcases"
      />

      <div className="space-y-8">
        {projects.map((project, idx) => {
          const Icon = iconMap[project.art] || Sparkles
          const isFeatured = idx === 0

          return (
            <article key={project.id} className="reveal">
              {/* tilt={false} keeps the WebGL viewport container rock-steady with zero skew or resize drift */}
              <HoloTiltCard tilt={false} className="overflow-hidden">
                <div
                  className={`grid ${
                    isFeatured ? 'lg:grid-cols-[1.18fr_1fr]' : 'lg:grid-cols-[1fr_1.12fr]'
                  }`}
                >
                  {/* Project Dedicated 3D Environment (strictly bounded dimensions) */}
                  <div
                    className={`relative h-[290px] w-full min-w-0 shrink-0 overflow-hidden sm:h-[360px] lg:h-[430px] ${
                      !isFeatured ? 'lg:order-2' : ''
                    } border-b border-cyan-400/20 lg:border-b-0 ${
                      isFeatured ? 'lg:border-r' : 'lg:border-l'
                    }`}
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <SafeViewport3D
                        camera={{ position: [0, 0.55, 5.2], fov: 44 }}
                        ariaLabel={`Interactive 3D environment for ${project.title}`}
                        fallbackTitle={project.title}
                      >
                        <ProjectScene projectId={project.id} />
                      </SafeViewport3D>
                    )}

                    {/* Top-left HUD badge */}
                    <div className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-lg border border-cyan-400/35 bg-[#030609]/80 px-3 py-1.5 backdrop-blur">
                      <Icon size={14} className="text-[#00E5FF]" />
                      <span className="mono text-[11px] uppercase tracking-widest text-cyan-200">
                        {project.code}
                      </span>
                    </div>
                  </div>

                  {/* Project Details & Actions */}
                  <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="mono text-xs uppercase tracking-widest text-[#008CFF]">
                          PROJECT 0{idx + 1}
                        </span>
                        <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" />
                      </div>

                      <h3 className="display mt-2 text-2xl text-[#F5F8FF] sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-cyan-300">{project.tag}</p>
                      <p className="mt-4 text-[0.95rem] leading-relaxed text-[#9BAFC4]">
                        {project.text}
                      </p>

                      {project.highlights && (
                        <ul className="mt-5 space-y-2">
                          {project.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-center gap-2.5 text-sm text-[#F5F8FF]/90"
                            >
                              <CheckCircle2 size={15} className="shrink-0 text-[#00E5FF]" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <ul className="mt-5 flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <li key={t} className="tech-chip">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3 border-t border-cyan-400/15 pt-5">
                      {project.github ? (
                        <MagneticAction
                          as="a"
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-cyber btn-cyber-primary"
                        >
                          <Github size={16} />
                          <span>View Source Code</span>
                        </MagneticAction>
                      ) : (
                        <span className="mono inline-flex items-center rounded-lg border border-cyan-400/20 bg-[#030609]/60 px-3.5 py-2 text-xs text-[#9BAFC4]">
                          Repository link available on request
                        </span>
                      )}

                      {project.live && (
                        <MagneticAction
                          as="a"
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-cyber"
                        >
                          <ExternalLink size={16} />
                          <span>Live Demo</span>
                        </MagneticAction>
                      )}
                    </div>
                  </div>
                </div>
              </HoloTiltCard>
            </article>
          )
        })}
      </div>
    </section>
  )
}
