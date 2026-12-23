import { Suspense, lazy, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Nav from './components/Nav'
import CustomCursor from './components/CustomCursor'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Achievements from './sections/Achievements'
import CodingProfiles from './sections/CodingProfiles'
import Contact from './sections/Contact'

const WorldBackdrop = lazy(() => import('./scenes/WorldBackdrop'))

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [backdropReady, setBackdropReady] = useState(false)

  // Defer background 3D world until after initial Hero paint for smooth low-internet startup
  useEffect(() => {
    let cancelled = false
    const enable = () => {
      if (!cancelled) setBackdropReady(true)
    }
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(enable, { timeout: 600 })
      return () => {
        cancelled = true
        window.cancelIdleCallback(id)
      }
    }
    const timer = window.setTimeout(enable, 220)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true })
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.intro', {
        y: 24,
        opacity: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })

      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        })
      })

      gsap.utils.toArray('main section h2').forEach((heading) => {
        gsap.fromTo(
          heading,
          { y: 18, opacity: 0.45 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: heading,
              start: 'top 92%',
              end: 'top 58%',
              scrub: 0.55,
            },
          }
        )
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <div className="relative min-h-screen bg-[#030609] text-[#F5F8FF]">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#008CFF] focus:px-4 focus:py-2 focus:text-[#030609]"
      >
        Skip to content
      </a>

      {backdropReady ? (
        <Suspense fallback={null}>
          <WorldBackdrop />
        </Suspense>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_75%_15%,rgba(0,140,255,0.16),transparent_45%),#030609]"
        />
      )}

      <Nav />
      <CustomCursor />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <CodingProfiles />
        <Contact />
      </main>
    </div>
  )
}
