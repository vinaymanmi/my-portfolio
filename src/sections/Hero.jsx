import { lazy, useState } from 'react'
import { Download, Github, Linkedin, Mail, ArrowRight, Code2, ChevronDown } from 'lucide-react'
import { profile as p } from '../data/content'
import SafeViewport3D from '../components/three/SafeViewport3D'
import { MagneticAction } from '../components/MagneticButton'
import LeetCodeIcon from '../components/icons/LeetCodeIcon'

const HeroScene = lazy(() => import('../scenes/HeroScene'))

export default function Hero() {
  const [resumeStatus, setResumeStatus] = useState('')

  const handleResume = async () => {
    try {
      const response = await fetch(p.resume, { method: 'HEAD' })
      if (!response.ok || !response.headers.get('content-type')?.includes('pdf')) {
        setResumeStatus('The resume PDF has not been uploaded yet. Please request it via email.')
        return
      }
      const anchor = document.createElement('a')
      anchor.href = p.resume
      anchor.download = 'Vinay_Manmi_Resume.pdf'
      anchor.click()
      setResumeStatus('')
    } catch {
      setResumeStatus('Download failed. Please try again or email directly.')
    }
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24 pb-12 lg:pb-16"
    >
      {/* Full-Screen Interactive 3D Workstation on Desktop/Tablet */}
      <div className="hidden lg:block lg:absolute lg:inset-0 lg:z-10">
        <div className="h-full w-full lg:pl-[28%]">
          <SafeViewport3D
            camera={{ position: [0, 0.92, 6.75], fov: 42 }}
            ariaLabel="Interactive 3D futuristic developer workstation laptop with holographic panels and digital city"
            fallbackTitle="3D Developer Workstation"
            fallbackDetail="WebGL2 is unavailable on this device. All portfolio sections remain accessible below."
          >
            <HeroScene />
          </SafeViewport3D>
        </div>
        {/* Left atmospheric gradient scrim for crisp text legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[62%] bg-gradient-to-r from-[#030609] via-[#030609]/82 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#030609] to-transparent"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="wrap pointer-events-none relative z-20 grid items-center gap-10 lg:grid-cols-[1.02fr_1fr]">
        <div className="pointer-events-auto max-w-xl">
          <div className="intro mb-4 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-[#07111F]/80 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_12px_#00E5FF]" />
            <span className="mono text-xs uppercase tracking-[0.2em] text-cyan-300">
              {p.name} {p.availability ? `• ${p.availability}` : '• Portfolio'}
            </span>
          </div>

          <h1 className="intro display text-4xl leading-[1.02] text-[#F5F8FF] sm:text-6xl xl:text-[4.25rem]">
            I BUILD{' '}
            <span className="bg-gradient-to-r from-[#008CFF] via-[#00E5FF] to-[#008CFF] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(0,140,255,0.45)]">
              DIGITAL
            </span>{' '}
            EXPERIENCES
          </h1>

          <p className="intro mt-5 flex items-center gap-2 text-base font-semibold tracking-wide text-cyan-300 sm:text-lg">
            <Code2 size={17} className="shrink-0 text-[#00E5FF]" />
            <span>{p.title}</span>
          </p>

          <p className="intro mt-4 max-w-lg text-base leading-relaxed text-[#9BAFC4]">
            {p.tagline}
          </p>

          <div className="intro mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticAction as="a" href="#projects" className="btn-cyber btn-cyber-primary">
              <span>EXPLORE MY WORK</span>
              <ArrowRight size={16} />
            </MagneticAction>
            <MagneticAction as="a" href="#contact" className="btn-cyber">
              <span>LET&apos;S CONNECT</span>
            </MagneticAction>
            <MagneticAction as="button" type="button" onClick={handleResume} className="btn-cyber">
              <Download size={16} />
              <span>DOWNLOAD RESUME</span>
            </MagneticAction>
          </div>

          {resumeStatus && (
            <p role="status" className="mt-3 text-sm text-cyan-200">
              {resumeStatus}
            </p>
          )}

          {/* Verified Social Channels & Quick Telemetry */}
          <div className="intro mt-8 flex flex-wrap items-center gap-3.5">
            {[
              { Icon: Github, href: p.github, label: 'GitHub', external: true },
              { Icon: Linkedin, href: p.linkedin, label: 'LinkedIn', external: true },
              { Icon: LeetCodeIcon, href: p.leetcode, label: 'LeetCode', external: true },
              { Icon: Mail, href: `mailto:${p.email}`, label: 'Email', external: false },
            ].map(({ Icon, href, label, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/25 bg-[#06101e]/75 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#9BAFC4] backdrop-blur transition hover:border-[#00E5FF] hover:text-[#00E5FF] hover:shadow-[0_0_18px_rgba(0,229,255,0.22)]"
              >
                <Icon size={15} />
                <span>{label}</span>
              </a>
            ))}
          </div>

          <div className="intro mt-8 hidden items-center gap-3 border-t border-cyan-400/15 pt-5 lg:inline-flex">
            <a
              href="#about"
              className="mono inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#9BAFC4] transition hover:text-[#00E5FF]"
            >
              <ChevronDown size={15} className="text-[#00E5FF]" />
              <span>Explore Portfolio</span>
            </a>
          </div>
        </div>

        {/* Dedicated Mobile / Tablet Interactive 3D Viewport */}
        <div className="cyber-frame pointer-events-auto relative h-[370px] w-full overflow-hidden sm:h-[460px] lg:hidden">
          <SafeViewport3D
            camera={{ position: [0, 1.05, 8.2], fov: 44 }}
            ariaLabel="Interactive 3D developer laptop workstation"
          >
            <HeroScene />
          </SafeViewport3D>
        </div>

        {/* Desktop Subtle HUD Telemetry Badges anchored right */}
        <div className="pointer-events-none hidden lg:flex lg:h-[520px] lg:flex-col lg:items-end lg:justify-between">
          <div className="holo-card px-4 py-3 text-right">
            <span className="mono block text-[11px] uppercase tracking-widest text-cyan-300">
              Current Focus
            </span>
            <span className="display text-sm text-[#F5F8FF]">MERN Stack • Three.js • AI</span>
          </div>
          <div className="holo-card px-4 py-3 text-right">
            <span className="mono block text-[11px] uppercase tracking-widest text-cyan-300">
              Education
            </span>
            <span className="display text-sm text-[#F5F8FF]">
              BCA IV Sem · KLE Mahalingpur
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
