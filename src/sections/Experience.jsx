import { lazy } from 'react'
import { BookOpen, Briefcase, MapPin } from 'lucide-react'
import { education, experience } from '../data/content'
import SafeViewport3D from '../components/three/SafeViewport3D'
import { HoloTiltCard } from '../components/MagneticButton'
import SectionHeader from '../components/SectionHeader'

const ExperienceScene = lazy(() =>
  import('../scenes/MilestoneScenes').then((mod) => ({ default: mod.ExperienceScene }))
)

export default function Experience() {
  return (
    <section id="experience" className="wrap relative z-20 scroll-mt-24 py-24">
      <SectionHeader
        index="04"
        eyebrow="Academic & Developer Journey"
        title="EXPERIENCE &"
        accent="EDUCATION"
        meta="Verified Academic & Project Timeline"
      />

      <div className="grid items-stretch gap-8 lg:grid-cols-[0.95fr_1.15fr]">
        {/* 3D Academic Helix Viewport */}
        <div className="cyber-frame reveal relative h-[340px] w-full min-w-0 overflow-hidden sm:h-[420px] lg:h-[470px]">
          <SafeViewport3D
            camera={{ position: [0, 0.1, 5.2], fov: 44 }}
            ariaLabel="Interactive 3D academic DNA helix and BCA credential slab"
            fallbackTitle="Academic Journey Helix"
          >
            <ExperienceScene />
          </SafeViewport3D>
        </div>

        {/* Education & Practical Experience Glass Panels */}
        <div className="flex flex-col gap-6">
          <HoloTiltCard className="reveal p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="mono inline-flex items-center gap-2 text-xs uppercase tracking-widest text-cyan-300">
                  <BookOpen size={15} />
                  <span>Education</span>
                </span>
                <h3 className="display mt-2 text-2xl text-[#F5F8FF]">{education.degree}</h3>
                <p className="mt-1 flex items-center gap-2 text-sm text-[#9BAFC4]">
                  <MapPin size={14} className="text-[#008CFF]" />
                  <span>
                    {education.institution} · {education.semester} · {education.location}
                  </span>
                </p>
              </div>
              <span className="tech-chip">{education.semester}</span>
            </div>

            {/* 4-Semester Learning Trajectory */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {education.milestones.map((m) => (
                <div
                  key={m.sem}
                  className="rounded-xl border border-cyan-400/20 bg-[#030609]/70 p-3.5"
                >
                  <span className="mono text-xs font-semibold text-[#00E5FF]">{m.sem}</span>
                  <p className="mt-1 text-xs leading-relaxed text-[#9BAFC4]">{m.focus}</p>
                </div>
              ))}
            </div>
          </HoloTiltCard>

          <HoloTiltCard className="reveal p-6">
            <span className="mono inline-flex items-center gap-2 text-xs uppercase tracking-widest text-cyan-300">
              <Briefcase size={15} />
              <span>Practical Experience</span>
            </span>
            <div className="mt-4 space-y-4">
              {experience.map((item) => (
                <div
                  key={item.role}
                  className="rounded-xl border border-cyan-400/15 bg-[#030609]/65 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="display text-lg text-[#F5F8FF]">{item.role}</h4>
                    <span className="mono text-xs text-cyan-300">
                      {item.place} · {item.period}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#9BAFC4]">{item.detail}</p>
                </div>
              ))}
            </div>
          </HoloTiltCard>
        </div>
      </div>
    </section>
  )
}
