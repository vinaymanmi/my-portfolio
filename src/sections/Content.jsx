import {Shield,BarChart3,Grid3x3,Github,ExternalLink,Trophy,Code2} from 'lucide-react'
import {about,facts,skills,projects,achievements,experience} from '../data/content'
const art={shield:Shield,chart:BarChart3,weave:Grid3x3}
const tilt=e=>{if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const el=e.currentTarget,r=el.getBoundingClientRect()
  el.style.transform=`perspective(800px) rotateY(${((e.clientX-r.left)/r.width-.5)*9}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*9}deg)`}
const flat=e=>e.currentTarget.style.transform=''
const S=({id,title,children})=><section id={id} className="wrap scroll-mt-20 py-20"><h2 className="display mb-8 text-3xl sm:text-4xl">{title}</h2>{children}</section>
export default function Content(){return <>
  <S id="about" title="About me"><div className="grid gap-6 lg:grid-cols-2"><div className="space-y-4 text-[#9BAFC4]">{about.map(t=><p key={t}>{t}</p>)}</div>
    <div className="grid gap-4"><div className="glass reveal p-5"><b>Education</b><p>Bachelor of Computer Applications, IV Semester<br/>KLE BCA College, Mahalingpur, Karnataka</p></div>
    {Object.entries(facts).map(([k,v])=><details key={k} className="glass reveal p-5"><summary className="cursor-pointer font-semibold">{k}</summary><p className="mt-2 text-[#9BAFC4]">{v}</p></details>)}</div></div></S>
  <S id="skills" title="Technical skills"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Object.entries(skills).map(([k,v])=><div key={k} className="reveal"><div className="glass h-full p-5" onPointerMove={tilt} onPointerLeave={flat}><h3 className="mb-3 flex gap-2 text-cyan-300"><Code2/>{k}</h3><ul className="flex flex-wrap gap-2">{v.map(s=><li key={s} className="chip">{s}</li>)}</ul></div></div>)}</div></S>
  <S id="projects" title="Projects"><div className="grid gap-6 lg:grid-cols-3">{projects.map((p,i)=>{const I=art[p.art]||Code2;return <div key={p.title} className={`reveal ${i===0?'lg:col-span-3':''} ${i?'lg:last:col-span-2':''}`}><article className="glass h-full overflow-hidden" onPointerMove={tilt} onPointerLeave={flat}>
    <div className={`art ${p.art}`}>{p.image?<img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover"/>:<I size={64} aria-hidden/>}</div>
    <div className="p-6"><h3 className="display text-2xl">{p.title}</h3><p className="text-cyan-300">{p.tag}</p><p className="my-3 text-[#9BAFC4]">{p.text}</p><ul className="flex flex-wrap gap-2">{p.tech.map(t=><li key={t} className="chip">{t}</li>)}</ul>
    <div className="mt-4 flex gap-3">{p.github&&<a className="btn" href={p.github} target="_blank" rel="noreferrer"><Github size={16}/>View code</a>}{p.live&&<a className="btn" href={p.live} target="_blank" rel="noreferrer"><ExternalLink size={16}/>Live demo</a>}</div></div></article></div>})}</div></S>
  <S id="experience" title="Experience and education"><div className="grid gap-6 md:grid-cols-2"><div className="glass reveal p-6"><h3 className="text-cyan-300">Education</h3><b>Bachelor of Computer Applications</b><p>KLE BCA College, Mahalingpur. IV Semester.</p></div>
    <div className="glass reveal p-6"><h3 className="text-cyan-300">Practical experience</h3>{experience.map(x=><div key={x.role} className="mb-4"><b>{x.role}</b><p className="text-sm">{x.place}, {x.period}</p><p className="text-[#9BAFC4]">{x.detail}</p></div>)}</div></div></S>
  <S id="achievements" title="Hackathons and participation"><ol className="space-y-5 border-l border-cyan-400/40 pl-6">{achievements.map(([t,w,d])=><li key={t} className="glass reveal relative p-5"><Trophy className="mb-2 text-cyan-300"/><h3 className="display text-xl">{t}</h3><p className="text-sm text-cyan-300">{w}</p><p className="text-[#9BAFC4]">{d}</p></li>)}</ol></S>
</>}
