import { lazy, useState } from 'react'
import { Copy, Check, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react'
import { profile as p } from '../data/content'
import SafeViewport3D from '../components/three/SafeViewport3D'
import { HoloTiltCard, MagneticAction } from '../components/MagneticButton'
import SectionHeader from '../components/SectionHeader'
import LeetCodeIcon from '../components/icons/LeetCodeIcon'

const ContactScene = lazy(() =>
  import('../scenes/MilestoneScenes').then((mod) => ({ default: mod.ContactScene }))
)

export default function Contact() {
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    const name = String(data.name || '').trim()
    const email = String(data.email || '').trim()
    const message = String(data.message || '').trim()

    if (!name || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
      setStatus('Please enter your name, a valid email, and a message of at least 10 characters.')
      return
    }

    const subject = encodeURIComponent(`Portfolio message from ${name}`)
    const body = encodeURIComponent(`${message}\n\nReply to: ${email}`)
    window.location.href = `mailto:${p.email}?subject=${subject}&body=${body}`
    setStatus('Your email client should open with a pre-filled draft. Press Send to deliver it.')
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(p.email)
      setCopied(true)
      setStatus('Email address copied to clipboard.')
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setStatus(`Copy unavailable — please email ${p.email}`)
    }
  }

  return (
    <section id="contact" className="wrap relative z-20 scroll-mt-24 py-24">
      <SectionHeader
        index="07"
        eyebrow="Get In Touch"
        title="LET'S BUILD SOMETHING"
        accent="AMAZING"
        meta="Open To Opportunities"
      />

      <div className="grid items-stretch gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Left: 3D Comms Control Core + Direct Channels */}
        <div className="flex flex-col gap-6">
          <div className="cyber-frame reveal relative h-[280px] w-full min-w-0 overflow-hidden sm:h-[320px]">
            <SafeViewport3D
              camera={{ position: [0, 0.1, 5.1], fov: 44 }}
              ariaLabel="Interactive 3D communication core with holographic envelope and orbital telemetry globe"
              fallbackTitle="Comms Control Core"
            >
              <ContactScene />
            </SafeViewport3D>
          </div>

          <HoloTiltCard className="reveal p-6">
            <h3 className="display text-xl text-[#F5F8FF]">{p.name}</h3>
            <div className="mt-3 space-y-2.5 text-sm text-[#9BAFC4]">
              <p className="flex items-center gap-2.5">
                <MapPin size={16} className="shrink-0 text-[#008CFF]" />
                <span>{p.location}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-[#00E5FF]" />
                <a
                  href={`mailto:${p.email}`}
                  className="break-all text-cyan-300 underline-offset-4 hover:underline"
                >
                  {p.email}
                </a>
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <MagneticAction as="button" type="button" onClick={copyEmail} className="btn-cyber">
                {copied ? <Check size={16} className="text-[#00E5FF]" /> : <Copy size={16} />}
                <span>{copied ? 'Copied' : 'Copy Email'}</span>
              </MagneticAction>
              <MagneticAction
                as="a"
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="btn-cyber"
              >
                <Github size={16} />
                <span>GitHub</span>
              </MagneticAction>
              <MagneticAction
                as="a"
                href={p.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-cyber"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </MagneticAction>
              <MagneticAction
                as="a"
                href={p.leetcode}
                target="_blank"
                rel="noreferrer"
                className="btn-cyber"
              >
                <LeetCodeIcon size={16} />
                <span>LeetCode</span>
              </MagneticAction>
            </div>
          </HoloTiltCard>
        </div>

        {/* Right: Holographic Message Terminal */}
        <HoloTiltCard className="reveal flex flex-col justify-between p-6 sm:p-8">
          <form noValidate onSubmit={handleSubmit} className="space-y-5">
            <div className="border-b border-cyan-400/15 pb-4">
              <span className="mono text-xs uppercase tracking-widest text-cyan-300">
                Direct Message
              </span>
              <h3 className="display mt-1 text-2xl text-[#F5F8FF]">Send a Message</h3>
            </div>

            <label className="block text-sm font-medium text-[#F5F8FF]">
              <span>Your Name</span>
              <input
                name="name"
                type="text"
                placeholder="Recruiter or collaborator name"
                className="cyber-field"
              />
            </label>

            <label className="block text-sm font-medium text-[#F5F8FF]">
              <span>Your Email</span>
              <input
                name="email"
                type="email"
                placeholder="you@company.com"
                className="cyber-field"
              />
            </label>

            <label className="block text-sm font-medium text-[#F5F8FF]">
              <span>Message</span>
              <textarea
                name="message"
                rows={5}
                placeholder="Share a project idea, collaboration, or opportunity…"
                className="cyber-field resize-y"
              />
            </label>

            <MagneticAction type="submit" className="btn-cyber btn-cyber-primary w-full sm:w-auto">
              <Send size={16} />
              <span>Open Email Draft</span>
            </MagneticAction>

            {status && (
              <p role="status" className="text-sm text-cyan-200">
                {status}
              </p>
            )}
          </form>
        </HoloTiltCard>
      </div>

      <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-cyan-400/15 pt-8 text-xs text-[#9BAFC4] sm:flex-row">
        <p className="mono">
          © {new Date().getFullYear()} {p.name} · Crafted with React, Three.js, R3F &amp; GSAP
        </p>
        <p className="mono text-cyan-300/80">{p.location}</p>
      </footer>
    </section>
  )
}
