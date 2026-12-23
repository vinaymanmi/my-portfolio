import { lazy, useEffect, useState } from 'react'
import { ExternalLink, Code2, CheckCircle2 } from 'lucide-react'
import { profile as p } from '../data/content'
import SafeViewport3D from '../components/three/SafeViewport3D'
import { HoloTiltCard, MagneticAction } from '../components/MagneticButton'
import SectionHeader from '../components/SectionHeader'
import LeetCodeIcon from '../components/icons/LeetCodeIcon'

const CodingProfileScene = lazy(() => import('../scenes/CodingProfileScene'))

export default function CodingProfiles() {
  const [stats, setStats] = useState(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'unavailable'

  useEffect(() => {
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 4500)

    const fetchLeetCodeStats = async () => {
      try {
        const res = await fetch(
          `https://leetcode-stats-api.herokuapp.com/${encodeURIComponent(p.leetcodeUsername)}`,
          { signal: controller.signal }
        )
        if (!res.ok) throw new Error('Stats unavailable')
        const data = await res.json()

        if (
          data?.status === 'success' &&
          Number.isFinite(data.totalSolved) &&
          Number.isFinite(data.easySolved) &&
          Number.isFinite(data.mediumSolved) &&
          Number.isFinite(data.hardSolved)
        ) {
          setStats({
            totalSolved: data.totalSolved,
            easySolved: data.easySolved,
            mediumSolved: data.mediumSolved,
            hardSolved: data.hardSolved,
            contestRating:
              Number.isFinite(data.contestRating) && data.contestRating > 0
                ? Math.round(data.contestRating)
                : null,
          })
          setStatus('ready')
        } else {
          setStatus('unavailable')
        }
      } catch {
        if (!controller.signal.aborted) {
          setStatus('unavailable')
        } else {
          setStatus('unavailable')
        }
      } finally {
        window.clearTimeout(timeoutId)
      }
    }

    fetchLeetCodeStats()

    return () => {
      controller.abort()
      window.clearTimeout(timeoutId)
    }
  }, [])

  return (
    <section id="coding-profiles" className="wrap relative z-20 scroll-mt-24 py-24">
      <SectionHeader
        index="06"
        eyebrow="Problem Solving & DSA"
        title="CODING"
        accent="PROFILES"
        meta="Competitive Programming & Algorithms"
      />

      <div className="reveal">
        <HoloTiltCard tilt={false} className="overflow-hidden">
          <div className="grid items-stretch lg:grid-cols-[0.92fr_1.18fr]">
            {/* 3D LeetCode Geometric Emblem Viewport */}
            <div className="relative h-[280px] w-full min-w-0 overflow-hidden border-b border-cyan-400/20 sm:h-[340px] lg:h-[380px] lg:border-b-0 lg:border-r">
              <SafeViewport3D
                camera={{ position: [0, 0.1, 4.9], fov: 42 }}
                ariaLabel="Interactive 3D LeetCode emblem"
                fallbackTitle="LeetCode Profile"
              >
                <CodingProfileScene />
              </SafeViewport3D>
            </div>

            {/* Futuristic LeetCode Profile Card Content */}
            <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-cyan-400/40 bg-[#008CFF]/15 text-[#00E5FF] shadow-[0_0_22px_rgba(0,229,255,0.22)]">
                      <LeetCodeIcon size={24} />
                    </div>
                    <div>
                      <span className="mono text-[11px] uppercase tracking-widest text-cyan-300">
                        LeetCode Profile
                      </span>
                      <h3 className="display text-2xl text-[#F5F8FF] sm:text-3xl">
                        {p.leetcodeUsername}
                      </h3>
                    </div>
                  </div>

                  <span className="tech-chip">
                    <Code2 size={13} className="text-[#00E5FF]" />
                    <span>DSA &amp; Algorithms</span>
                  </span>
                </div>

                {/* Clickable Profile Link */}
                <div className="mt-5 rounded-xl border border-cyan-400/20 bg-[#030609]/70 px-4 py-3">
                  <span className="mono block text-[11px] uppercase tracking-widest text-[#9BAFC4]">
                    Profile URL
                  </span>
                  <a
                    href={p.leetcode}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-2 break-all font-mono text-sm text-cyan-300 transition hover:text-[#00E5FF] hover:underline"
                  >
                    <span>{p.leetcode}</span>
                    <ExternalLink size={14} className="shrink-0" />
                  </a>
                </div>

                {/* Verified Live Statistics (only rendered when API returns real data) */}
                {status === 'ready' && stats ? (
                  <div className="mt-5 space-y-3">
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      <div className="rounded-xl border border-cyan-400/25 bg-[#06101e]/80 p-3.5 transition hover:border-[#00E5FF]/60">
                        <span className="mono block text-[11px] uppercase tracking-wider text-[#9BAFC4]">
                          Solved
                        </span>
                        <span className="display mt-1 block text-2xl text-[#00E5FF]">
                          {stats.totalSolved}
                        </span>
                      </div>
                      <div className="rounded-xl border border-cyan-400/20 bg-[#06101e]/75 p-3.5 transition hover:border-[#00E5FF]/50">
                        <span className="mono block text-[11px] uppercase tracking-wider text-[#9BAFC4]">
                          Easy
                        </span>
                        <span className="display mt-1 block text-2xl text-[#F5F8FF]">
                          {stats.easySolved}
                        </span>
                      </div>
                      <div className="rounded-xl border border-cyan-400/20 bg-[#06101e]/75 p-3.5 transition hover:border-[#00E5FF]/50">
                        <span className="mono block text-[11px] uppercase tracking-wider text-[#9BAFC4]">
                          Medium
                        </span>
                        <span className="display mt-1 block text-2xl text-[#F5F8FF]">
                          {stats.mediumSolved}
                        </span>
                      </div>
                      <div className="rounded-xl border border-cyan-400/20 bg-[#06101e]/75 p-3.5 transition hover:border-[#00E5FF]/50">
                        <span className="mono block text-[11px] uppercase tracking-wider text-[#9BAFC4]">
                          Hard
                        </span>
                        <span className="display mt-1 block text-2xl text-[#F5F8FF]">
                          {stats.hardSolved}
                        </span>
                      </div>
                    </div>

                    {stats.contestRating !== null && (
                      <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/25 bg-[#008CFF]/10 px-3.5 py-2 text-xs text-cyan-200">
                        <CheckCircle2 size={14} className="text-[#00E5FF]" />
                        <span className="mono">
                          Contest Rating: <strong className="text-[#F5F8FF]">{stats.contestRating}</strong>
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mt-5 rounded-xl border border-cyan-400/15 bg-[#030609]/60 px-4 py-3.5 text-sm text-[#9BAFC4]">
                    {status === 'loading'
                      ? 'Checking live LeetCode profile statistics…'
                      : 'View real-time submissions, problem breakdown, and contest activity directly on LeetCode.'}
                  </div>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-cyan-400/15 pt-5">
                <MagneticAction
                  as="a"
                  href={p.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-cyber btn-cyber-primary"
                >
                  <LeetCodeIcon size={16} />
                  <span>View LeetCode Profile</span>
                  <ExternalLink size={15} />
                </MagneticAction>

                <span className="mono text-xs text-[#9BAFC4]">
                  USERNAME: <span className="text-cyan-300">{p.leetcodeUsername}</span>
                </span>
              </div>
            </div>
          </div>
        </HoloTiltCard>
      </div>
    </section>
  )
}
