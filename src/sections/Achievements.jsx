import { lazy, useState } from 'react'
import { Trophy, Sparkles } from 'lucide-react'
import { achievements } from '../data/content'
import SafeViewport3D from '../components/three/SafeViewport3D'
import { HoloTiltCard } from '../components/MagneticButton'
import SectionHeader from '../components/SectionHeader'

const AchievementsScene = lazy(() =>
  import('../scenes/MilestoneScenes').then((mod) => ({ default: mod.AchievementsScene }))
)

export default function Achievements() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="achievements" className="wrap relative z-20 scroll-mt-24 py-24">
      <SectionHeader
        index="05"
        eyebrow="Hackathons & Milestones"
        title="HACKATHONS &"
        accent="ACHIEVEMENTS"
        meta="Interactive 3D Timeline"
      />

      <div className="grid items-stretch gap-8 lg:grid-cols-[1.15fr_0.9fr]">
        {/* Interactive Timeline Cards */}
        <ol className="relative space-y-5 border-l-2 border-cyan-400/35 pl-6">
          {achievements.map((item, idx) => {
            const isSelected = activeIndex === idx
            return (
              <li key={item.id} className="reveal relative">
                {/* Glowing timeline node dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 transition ${
                    isSelected
                      ? 'border-[#030609] bg-[#00E5FF] shadow-[0_0_16px_#00E5FF]'
                      : 'border-cyan-400/60 bg-[#07111F]'
                  }`}
                />
                <HoloTiltCard
                  className={`cursor-pointer p-5 transition ${
                    isSelected ? 'border-[#00E5FF]/70' : ''
                  }`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Trophy
                        size={18}
                        className={isSelected ? 'text-[#00E5FF]' : 'text-[#008CFF]'}
                      />
                      <h3 className="display text-xl text-[#F5F8FF]">{item.title}</h3>
                    </div>
                    <span className="tech-chip">
                      <Sparkles size={12} />
                      <span>{item.badge}</span>
                    </span>
                  </div>
                  <p className="mt-1.5 font-mono text-xs text-cyan-300">{item.meta}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9BAFC4]">{item.detail}</p>
                </HoloTiltCard>
              </li>
            )
          })}
        </ol>

        {/* 3D Milestone Nexus Viewport */}
        <div className="cyber-frame reveal relative h-[340px] w-full min-w-0 overflow-hidden sm:h-[420px] lg:h-[520px]">
          <SafeViewport3D
            camera={{ position: [0, 0, 5.2], fov: 44 }}
            ariaLabel="Interactive 3D milestone nexus connecting hackathon and competition beacons"
            fallbackTitle="Milestone Nexus"
          >
            <AchievementsScene activeIndex={activeIndex} />
          </SafeViewport3D>
          <div className="pointer-events-none absolute bottom-4 left-4 right-4 rounded-xl border border-cyan-400/20 bg-[#030609]/85 px-4 py-3 backdrop-blur">
            <span className="mono block text-[11px] uppercase tracking-widest text-cyan-300">
              Active Beacon 0{activeIndex + 1}
            </span>
            <span className="display text-sm text-[#F5F8FF]">
              {achievements[activeIndex]?.title}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
