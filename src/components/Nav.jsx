import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'coding-profiles', label: 'Coding' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -52% 0px' }
    )

    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="mx-auto max-w-[1280px] overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#02050a]/80 shadow-[0_18px_48px_rgba(0,0,0,0.75)] backdrop-blur-2xl">
        {/* Subtle Scroll Progress Line */}
        <div className="h-[2px] w-full bg-[#06101e]">
          <div
            className="h-full bg-gradient-to-r from-[#006EFF] via-[#008CFF] to-[#00E5FF] transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        <nav className="flex flex-wrap items-center justify-between px-4 py-3 sm:px-6" aria-label="Main">
          <a
            href="#home"
            className="display flex items-center gap-2.5 text-base tracking-wider text-[#F5F8FF] sm:text-lg"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-cyan-400/40 bg-[#008CFF]/15 text-xs font-bold tracking-tighter text-[#00E5FF] shadow-[0_0_14px_rgba(0,229,255,0.22)]">
              VM
            </span>
            <span>
              VINAY <span className="text-[#00E5FF]">MANMI</span>
            </span>
          </a>

          <button
            type="button"
            className="rounded-lg border border-cyan-400/25 bg-[#06101e]/90 p-2 text-cyan-300 lg:hidden"
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>

          <ul
            className={`${
              open ? 'mt-3 flex border-t border-cyan-400/15 pt-3' : 'hidden'
            } w-full flex-col gap-1 lg:mt-0 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-1 lg:border-t-0 lg:pt-0`}
          >
            {navLinks.map(({ id, label }) => {
              const isCurrent = active === id
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`relative block rounded-lg px-3.5 py-2 text-xs font-semibold uppercase tracking-widest transition-all ${
                      isCurrent
                        ? 'bg-[#008CFF]/16 text-[#00E5FF] shadow-[inset_0_0_14px_rgba(0,229,255,0.16)]'
                        : 'text-[#9BAFC4] hover:bg-[#06101e]/85 hover:text-[#F5F8FF]'
                    }`}
                  >
                    {label}
                    {isCurrent && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 bottom-0.5 hidden h-[2px] rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF] lg:block"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
