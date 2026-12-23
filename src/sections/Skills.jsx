import { lazy, useState } from 'react'
import { Code2, Layers, Cpu } from 'lucide-react'
import { skillEcosystem, skills } from '../data/content'
import SafeViewport3D from '../components/three/SafeViewport3D'
import { HoloTiltCard } from '../components/MagneticButton'
import SectionHeader from '../components/SectionHeader'

const SkillsScene = lazy(() => import('../scenes/SkillsScene'))

export default function Skills() {
  const [selectedId, setSelectedId] = useState('react')
  const [hoveredId, setHoveredId] = useState(null)

  const activeId = hoveredId || selectedId
  const activeNode = skillEcosystem.find((s) => s.id === activeId) || skillEcosystem[0]

  return (
    <section id="skills" className="wrap relative z-20 scroll-mt-24 py-24">
      <SectionHeader
        index="02"
        eyebrow="Technology Ecosystem"
        title="TECHNICAL"
        accent="SKILLS"
        meta="Interactive 3D Showcase"
      />

      {/* Interactive 3D Constellation Viewport */}
      <div className="cyber-frame reveal mb-8 overflow-hidden">
        <div className="h-[380px] w-full sm:h-[440px]">
          <SafeViewport3D
            camera={{ position: [0, 0.25, 6.4], fov: 44 }}
            ariaLabel="Interactive 3D technology symbols for React, Node.js, MongoDB, JavaScript, Python, GitHub, and Three.js"
            fallbackTitle="3D Technology Ecosystem"
          >
            <SkillsScene
              activeId={activeId}
              onSelect={setSelectedId}
              onHover={setHoveredId}
            />
          </SafeViewport3D>
        </div>

        {/* Synchronized Active Technology Inspector Strip */}
        <div className="flex flex-col gap-4 border-t border-cyan-400/20 bg-[#07111F]/85 p-5 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cyan-400/40 bg-[#008CFF]/15 text-[#00E5FF]">
              <Cpu size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="display text-xl text-[#F5F8FF]">{activeNode.name}</h3>
                <span className="tech-chip">{activeNode.category}</span>
              </div>
              <p className="mt-1 text-sm text-[#9BAFC4]">{activeNode.role}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {skillEcosystem.map((item) => {
              const isSelected = activeId === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedId(item.id)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                    isSelected
                      ? 'border-[#00E5FF] bg-[#008CFF]/25 text-[#00E5FF] shadow-[0_0_16px_rgba(0,229,255,0.28)]'
                      : 'border-cyan-400/20 bg-[#030609]/80 text-[#9BAFC4] hover:border-cyan-400/60 hover:text-[#F5F8FF]'
                  }`}
                >
                  {item.name}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Categorized Glass Skill Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(skills).map(([category, list]) => (
          <div key={category} className="reveal">
            <HoloTiltCard
              className="h-full p-6"
              onMouseEnter={() => {
                const match = skillEcosystem.find((item) =>
                  list.some((s) => s.toLowerCase().includes(item.name.toLowerCase().replace('.js', '')))
                )
                if (match) setSelectedId(match.id)
              }}
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="display flex items-center gap-2.5 text-base uppercase tracking-wider text-cyan-300">
                  <Code2 size={18} />
                  <span>{category}</span>
                </h3>
                <Layers size={15} className="text-[#008CFF]" />
              </div>
              <ul className="flex flex-wrap gap-2">
                {list.map((tech) => (
                  <li key={tech} className="tech-chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </HoloTiltCard>
          </div>
        ))}
      </div>
    </section>
  )
}
