import { lazy } from 'react'
import { GraduationCap, Compass, Target, Code2 } from 'lucide-react'
import { about, education, facts } from '../data/content'
import SafeViewport3D from '../components/three/SafeViewport3D'
import { HoloTiltCard } from '../components/MagneticButton'
import SectionHeader from '../components/SectionHeader'

const AboutScene = lazy(() => import('../scenes/AboutScene'))

export default function About() {
  return (
    <section id="about" className="wrap relative z-20 scroll-mt-24 py-24">
      <SectionHeader
        index="01"
        eyebrow="Developer Identity"
        title="ABOUT"
        accent="ME"
        meta="Interactive 3D Profile"
      />

      <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_1fr]">
        {/* Interactive 3D Profile & Gyroscopic Environment */}
        <div className="cyber-frame reveal relative h-[360px] w-full min-w-0 overflow-hidden sm:h-[440px] lg:h-[500px]">
          <SafeViewport3D
            camera={{ position: [0, 0.2, 5.4], fov: 42 }}
            ariaLabel="Interactive 3D developer profile and rotating geometric core"
            fallbackTitle="Developer Identity Core"
          >
            <AboutScene />
          </SafeViewport3D>
          <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-cyan-400/20 bg-[#030609]/80 px-4 py-2.5 backdrop-blur">
            <span className="mono text-xs text-cyan-300">FULL STACK • 3D WEB</span>
            <span className="mono text-xs text-[#9BAFC4]">KARNATAKA, INDIA</span>
          </div>
        </div>

        {/* Narrative + 3D Glass Education & Fact Modules */}
        <div className="flex flex-col justify-between gap-5">
          <HoloTiltCard className="reveal p-6">
            <div className="mb-4 flex items-center gap-2.5 text-cyan-300">
              <Code2 size={18} />
              <span className="display text-sm uppercase tracking-wider">Engineering Mindset</span>
            </div>
            <div className="space-y-3.5 text-[0.96rem] leading-relaxed text-[#9BAFC4]">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </HoloTiltCard>

          <HoloTiltCard className="reveal p-6">
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cyan-400/35 bg-[#008CFF]/15 text-[#00E5FF]">
                <GraduationCap size={20} />
              </div>
              <div>
                <span className="mono text-[11px] uppercase tracking-widest text-cyan-300">
                  Education Profile
                </span>
                <h3 className="display mt-1 text-lg text-[#F5F8FF]">{education.degree}</h3>
                <p className="mt-1 text-sm text-[#9BAFC4]">
                  {education.institution} · {education.semester} · {education.location}
                </p>
              </div>
            </div>
          </HoloTiltCard>

          <div className="grid gap-4 sm:grid-cols-2">
            {Object.entries(facts).map(([label, detail], idx) => (
              <details key={label} open className="holo-card reveal group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-[#F5F8FF]">
                  <span className="flex items-center gap-2">
                    {idx === 0 ? (
                      <Compass size={16} className="text-[#00E5FF]" />
                    ) : (
                      <Target size={16} className="text-[#008CFF]" />
                    )}
                    <span className="display text-sm uppercase tracking-wider">{label}</span>
                  </span>
                  <span className="mono text-xs text-cyan-300">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#9BAFC4]">{detail}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
