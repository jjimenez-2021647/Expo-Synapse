'use client'

import { useEffect, useRef, useState, type MouseEvent, type RefCallback } from 'react'
import { ArrowLeft, UsersRound } from 'lucide-react'

import { Logo } from '@/components/logo'
import { LanguageToggle } from '@/components/language-toggle'
import { ParticleField } from '@/components/particle-field'
import { cn } from '@/lib/utils'

const technologyGroups = [
  {
    title: 'Frontend y experiencia',
    description: 'Interfaz, navegación, formularios, estado global y componentes visuales.',
    technologies: [
      'React',
      'Vite',
      'TailwindCSS',
      'Zustand',
      'React Router',
      'React Hook Form',
      'Lucide React',
      'Motion',
      'React Hot Toast',
      'Sonner',
    ],
  },
  {
    title: 'Backend y APIs',
    description: 'Servicios, rutas, validaciones, seguridad HTTP y documentación.',
    technologies: [
      'Node.js',
      'Express',
      'Axios',
      'Helmet',
      'CORS',
      'Morgan',
      'dotenv',
      'Express Validator',
      'Express Rate Limit',
      'Swagger',
    ],
  },
  {
    title: 'Datos y autenticación',
    description: 'Persistencia, modelos, roles, sesiones y protección de credenciales.',
    technologies: [
      'MongoDB',
      'Mongoose',
      'PostgreSQL',
      'Sequelize',
      'JWT',
      'Argon2',
    ],
  },
  {
    title: 'Tiempo real e IA',
    description: 'Colaboración en vivo, asistencia inteligente y videollamadas integradas.',
    technologies: [
      'Socket.IO',
      'Socket.IO Client',
      'Groq SDK',
      'Jitsi Meet',
      'Judge0',
    ],
  },
  {
    title: 'Archivos y herramientas',
    description: 'Subida de recursos, reportes, control de código y flujo de desarrollo.',
    technologies: [
      'Cloudinary',
      'Multer',
      'Nodemailer',
      'Simple Git',
      'PDFKit',
      'ESLint',
      'pnpm',
    ],
  },
]

const totalTechnologies = technologyGroups.reduce(
  (total, group) => total + group.technologies.length,
  0,
)

const teamMembers = [
  {
    name: 'Jefry Cruz',
    role: 'Desarrollador Full Stack',
    imageSrc: '/jefryDeveloper.jpeg',
    description:
      'Apoyó en la base de rooms y colaboró en vistas pre-login, planes y administración, aportando estructura visual para una experiencia más clara.',
    technologies: ['Rooms', 'Pre-login', 'Planes UI', 'Admin UI'],
  },
  {
    name: 'Rhandy Caná',
    role: 'Desarrollador Full Stack',
    imageSrc: '/Rhandy_Developer.jpeg',
    description:
      'Trabajó en la base de mensajes y apoyó en las vistas de feedback y perfil, fortaleciendo la comunicación dentro de la plataforma.',
    technologies: ['Mensajes', 'Feedback UI', 'Perfil UI'],
  },
  {
    name: 'Josué Jiménez',
    descriprole: 'Fundador y líder técnico',
    role: 'Desarrollador Full Stack',
    imageSrc: '/ScrumMaster_JosuéJiménez.jpeg',
    description:
      'Dirigió la visión técnica y el desarrollo principal de SynapseCode, integrando frontend, backend, microservicios, roles, planes y funciones avanzadas.',
    technologies: [
      'Arquitectura',
      'Microservicios',
      'Users',
      'Code Sessions',
      'Socket .io',
      'IA',
      'Jisti Meet',
    ],
    featured: true,
  },
  {
    name: 'Roberto Rodriguez',
    role: 'Desarrollador Full Stack',
    imageSrc: '/RobertoDeveloper.jpeg',
    description:
      'Colaboró en la base de ejecución de código y en vistas académicas de ingreso, carnets y datos estudiantiles para mejorar el registro.',
    technologies: ['Judge0', 'Carnets', 'Ingreso', 'Estudiantes'],
  },
  {
    name: 'Angel Fiorentin',
    role: 'Desarrollador Full Stack',
    imageSrc: '/FioreDeveloper.jpeg',
    description:
      'Desarrolló la base de participaciones y colaboró en la vista principal, aportando al control de integrantes y dinámicas dentro de cada room.',
    technologies: ['Participaciones', 'Rooms UI', 'Admin UI'],
  },
]

const supportMembers = [
  teamMembers[0],
  teamMembers[1],
  teamMembers[3],
  teamMembers[4],
]

const featuredMember = teamMembers[2]

type TeamMember = (typeof teamMembers)[number]

function TeamCard({
  member,
  featured = false,
  className = '',
  isHovered = false,
  onTouchToggle,
  setCardRef,
}: {
  member: TeamMember
  featured?: boolean
  className?: string
  isHovered?: boolean
  onTouchToggle?: (state: boolean) => void
  setCardRef: RefCallback<HTMLDivElement>
}) {
  return (
    <div
      ref={setCardRef}
      className={cn(
        'team-card-shell relative rounded-[2rem] p-[2px] transition-all duration-500 [transform-style:preserve-3d]',
        featured ? 'is-featured w-[min(100%,31rem)]' : 'is-support w-[min(100%,25rem)]',
        isHovered && 'is-hovered',
        className,
      )}
      onTouchStart={() => onTouchToggle?.(true)}
      onTouchEnd={() => onTouchToggle?.(false)}
    >
      <div className="team-card-glow pointer-events-none absolute inset-0 rounded-[2rem]" />

      <article
        className={cn(
          'team-card relative z-10 overflow-hidden rounded-[2rem] border border-primary/25 bg-[#0d1320]/75 p-6 backdrop-blur-xl',
          'transition-all duration-500 [transform-style:preserve-3d]',
          featured ? 'min-h-[34rem] border-primary/55 bg-[#0d1320]/85 p-8' : 'min-h-[21rem] sm:p-7',
        )}
      >
        <div
          className={cn(
            'pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(0,217,255,.22),transparent_35%),radial-gradient(circle_at_100%_100%,rgba(255,0,170,.18),transparent_45%)] opacity-70 transition-all duration-500',
            isHovered && 'opacity-100',
          )}
        />

        <div
          className={cn(
            'pointer-events-none absolute -left-1/2 top-0 h-full w-1/2 skew-x-[-20deg] bg-white/10 opacity-0 blur-sm transition-all duration-700',
            isHovered && 'left-[120%] opacity-100',
          )}
        />

        <div className="relative z-10 flex h-full flex-col items-center text-center">
          <div
            className={cn(
              'relative overflow-hidden rounded-full border border-primary/70 shadow-[0_0_35px_rgba(0,217,255,0.28)]',
              featured ? 'h-44 w-44' : 'h-28 w-28',
            )}
          >
            <img
              src={member.imageSrc}
              alt={member.name}
              className="h-full w-full scale-110 object-cover object-[50%_24%]"
            />
          </div>

          {featured && (
            <span className="mt-5 rounded-full border border-accent/50 bg-accent/15 px-4 py-1 text-xs font-black uppercase tracking-[0.2em] text-white shadow-[0_0_18px_rgba(255,0,255,0.28)]">
              Scrum Master
            </span>
          )}

          <h3
            className={cn(
              'mt-4 font-black text-white',
              featured ? 'text-5xl' : 'text-[1.7rem]',
            )}
          >
            {member.name}
          </h3>

          {'descriprole' in member && member.descriprole && (
            <p className="mt-1 font-bold text-[#b94cd4] [text-shadow:-1px_-1px_0_#000,1px_-1px_0_#000,-1px_1px_0_#000,1px_1px_0_#000]">
              {member.descriprole}
            </p>
          )}
          <p className="mt-1 font-bold text-primary">{member.role}</p>

          <p
            className={cn(
              'mt-4 text-slate-300',
              featured ? 'max-w-md text-base leading-7' : 'max-w-[18rem] text-sm leading-6',
            )}
          >
            {member.description}
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {member.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-bold text-primary shadow-[0_0_14px_rgba(0,217,255,0.12)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </article>
    </div>
  )
}

export default function ConocenosPage() {
  const pageRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Array<HTMLDivElement | null>>([])
  const rafRef = useRef(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const setCardRef = (index: number): RefCallback<HTMLDivElement> => (el) => {
    cardRefs.current[index] = el
  }

  const handleGridMouseMove = (event: MouseEvent<HTMLElement>) => {
    const { clientX, clientY } = event

    if (rafRef.current) return

    rafRef.current = window.requestAnimationFrame(() => {
      let matchedIndex: number | null = null

      cardRefs.current.forEach((el, index) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        if (
          clientX >= rect.left &&
          clientX <= rect.right &&
          clientY >= rect.top &&
          clientY <= rect.bottom
        ) {
          matchedIndex = index
        }
      })

      setHoveredIndex(matchedIndex)
      rafRef.current = 0
    })
  }

  useEffect(() => {
    let frameId = 0
    let nextX = 0
    let nextY = 0

    const flushCursor = () => {
      const page = pageRef.current

      if (page) {
        page.style.setProperty('--cursor-x', `${nextX}px`)
        page.style.setProperty('--cursor-y', `${nextY}px`)
      }

      frameId = 0
    }

    const update = (event: PointerEvent) => {
      const page = pageRef.current
      if (!page) return

      const rect = page.getBoundingClientRect()
      nextX = event.clientX - rect.left
      nextY = event.clientY - rect.top

      if (!frameId) {
        frameId = window.requestAnimationFrame(flushCursor)
      }
    }

    window.addEventListener('pointermove', update, { passive: true })

    return () => {
      window.removeEventListener('pointermove', update)
      if (frameId) window.cancelAnimationFrame(frameId)
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const handleBack = () => {
    window.location.href = '/'
  }

  return (
    <div
      ref={pageRef}
      className="relative flex min-h-screen flex-col overflow-x-hidden bg-[linear-gradient(135deg,#050812_0%,#0a0e17_50%,#0d0a1a_100%)] text-foreground"
    >
      <ParticleField />

      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute right-[15%] top-[20%] h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(255,0,255,0.08)_0%,transparent_70%)] blur-[40px]" />
        <div className="absolute bottom-[20%] left-[10%] h-[350px] w-[350px] rounded-full bg-[radial-gradient(circle,rgba(0,217,255,0.06)_0%,transparent_70%)] blur-[40px]" />
      </div>

      <nav className="relative z-10 w-full border-b-2 border-primary/50 bg-[#0a0e17]/80 shadow-[0_0_20px_rgba(0,217,255,0.25)] backdrop-blur-xl">
        <div className="mx-auto flex h-20 w-[min(calc(100%_-_2rem),78rem)] items-center justify-between gap-4 max-[480px]:w-[min(calc(100%_-_1rem),78rem)]">
          <Logo />

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-primary/30 bg-transparent px-4 text-sm font-bold text-primary transition-all hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(0,217,255,0.2)]"
            >
              <ArrowLeft className="h-4 w-4" />
              Regresar
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-10 mx-auto w-[min(calc(100%_-_2rem),78rem)] flex-1 py-[clamp(3rem,6vw,5rem)] max-[480px]:w-[min(calc(100%_-_1rem),78rem)]">
        <section className="grid justify-items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-primary">
            <UsersRound className="h-4 w-4" />
            Sobre Nosotros
          </span>

          <h1 className="mt-4 max-w-5xl text-[clamp(3rem,7vw,6.2rem)] font-black leading-[0.98] tracking-normal text-white">
            Nuestro Equipo
          </h1>

          <h2 className="mt-4 max-w-4xl text-[clamp(1rem,1.7vw,1.2rem)] leading-8 text-slate-300 [text-align:justify] [text-align-last:center] max-[640px]:[text-align-last:left]">
            Detrás de <span className="font-semibold text-primary">SynapseCode</span> hay un equipo de desarrolladores comprometido con crear herramientas que impulsen una educación más justa, innovadora y centrada en el aprendizaje. Nuestra misión es aprovechar la tecnología para facilitar la enseñanza, fortalecer el aprendizaje y mejorar la experiencia tanto de estudiantes como de docentes.
          </h2>
        </section>

        <section
          className="relative mx-auto mt-16 min-h-[52rem] w-full max-w-[100rem] overflow-visible rounded-[2.5rem] border border-primary/10 bg-transparent px-4 py-10 [perspective:1600px] sm:px-8 lg:px-12"
          onMouseMove={handleGridMouseMove}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_55%,rgba(0,217,255,0.16),transparent_32rem),radial-gradient(circle_at_50%_60%,rgba(255,0,255,0.12),transparent_40rem)]" />
          <div className="pointer-events-none absolute left-1/2 top-[80%] -z-10 h-20 w-[min(42rem,80vw)] -translate-x-1/2 rounded-full bg-primary/25 blur-3xl" />

          <div className="relative z-10 grid min-h-[46rem] items-center gap-10 [transform-style:preserve-3d] max-lg:grid-cols-1 max-lg:justify-items-center lg:grid-cols-[1.08fr_1.16fr_1.08fr] lg:gap-20 xl:gap-28">
            <div className="grid gap-12 max-lg:w-full max-lg:max-w-xl max-lg:justify-items-center lg:-rotate-[3deg] lg:[transform:translateZ(-70px)] xl:gap-16">
              <TeamCard
                setCardRef={setCardRef(0)}
                isHovered={hoveredIndex === 0}
                onTouchToggle={(state) => setHoveredIndex(state ? 0 : null)}
                member={supportMembers[0]}
                className="animate-[floatLeft_5s_ease-in-out_infinite]"
              />

              <TeamCard
                setCardRef={setCardRef(1)}
                isHovered={hoveredIndex === 1}
                onTouchToggle={(state) => setHoveredIndex(state ? 1 : null)}
                member={supportMembers[1]}
                className="animate-[floatLeft_6.2s_ease-in-out_infinite]"
              />
            </div>

            <div className="flex justify-center [transform-style:preserve-3d] max-lg:order-first lg:[transform:translateZ(110px)]">
              <TeamCard
                setCardRef={setCardRef(2)}
                isHovered={hoveredIndex === 2}
                onTouchToggle={(state) => setHoveredIndex(state ? 2 : null)}
                member={featuredMember}
                featured
                className="animate-[floatMain_4.8s_ease-in-out_infinite]"
              />
            </div>

            <div className="grid gap-12 max-lg:w-full max-lg:max-w-xl max-lg:justify-items-center lg:rotate-[3deg] lg:[transform:translateZ(-70px)] xl:gap-16">
              <TeamCard
                setCardRef={setCardRef(3)}
                isHovered={hoveredIndex === 3}
                onTouchToggle={(state) => setHoveredIndex(state ? 3 : null)}
                member={supportMembers[2]}
                className="animate-[floatRight_5.6s_ease-in-out_infinite]"
              />

              <TeamCard
                setCardRef={setCardRef(4)}
                isHovered={hoveredIndex === 4}
                onTouchToggle={(state) => setHoveredIndex(state ? 4 : null)}
                member={supportMembers[3]}
                className="animate-[floatRight_6.5s_ease-in-out_infinite]"
              />
            </div>
          </div>

          <style>{`
            @keyframes floatMain {
              0%, 100% {
                transform: translateY(0) translateZ(110px) rotateX(4deg) rotateY(-5deg) rotateZ(-1deg);
              }
              50% {
                transform: translateY(-24px) translateZ(145px) rotateX(8deg) rotateY(5deg) rotateZ(1deg);
              }
            }

            @keyframes floatLeft {
              0%, 100% {
                transform: translateY(0) translateZ(-30px) rotateX(5deg) rotateY(12deg) rotateZ(-5deg);
              }
              50% {
                transform: translateY(-20px) translateZ(25px) rotateX(8deg) rotateY(4deg) rotateZ(-2deg);
              }
            }

            @keyframes floatRight {
              0%, 100% {
                transform: translateY(0) translateZ(-30px) rotateX(5deg) rotateY(-12deg) rotateZ(5deg);
              }
              50% {
                transform: translateY(-20px) translateZ(25px) rotateX(8deg) rotateY(-4deg) rotateZ(2deg);
              }
            }

            @keyframes neonFlow {
              0% {
                background-position: 0% 50%;
              }

              100% {
                background-position: 400% 50%;
              }
            }

            .team-card-shell {
              box-shadow:
                0 32px 90px rgba(0, 0, 0, 0.45),
                0 0 34px rgba(0, 217, 255, 0.14);
            }

            .team-card-glow {
              opacity: 0;
              background: linear-gradient(
                135deg,
                #00d9ff,
                #00ffff,
                #ff0088,
                #ff00ff,
                #00d9ff
              );
              background-size: 400% 400%;
              filter:
                blur(4px)
                drop-shadow(0 0 16px rgba(0, 217, 255, 0.8))
                drop-shadow(0 0 30px rgba(255, 0, 170, 0.45));
              animation: neonFlow 6s linear infinite;
              transition: opacity 0.4s ease, transform 0.4s ease;
            }

            .team-card-shell:hover .team-card-glow,
            .team-card-shell.is-hovered .team-card-glow {
              opacity: 1;
              transform: scale(1.015);
            }

            .team-card-shell::after {
              content: "";
              position: absolute;
              left: 50%;
              bottom: -22px;
              width: 76%;
              height: 26px;
              transform: translateX(-50%);
              border-radius: 999px;
              background: radial-gradient(
                ellipse,
                rgba(0, 217, 255, 0.5),
                rgba(255, 0, 170, 0.25),
                transparent 72%
              );
              filter: blur(20px);
              opacity: 0;
              transition: opacity 0.4s ease;
              pointer-events: none;
            }

            .team-card-shell:hover::after,
            .team-card-shell.is-hovered::after {
              opacity: 1;
            }

            .team-card {
              box-shadow:
                inset 0 0 24px rgba(0, 217, 255, 0.05);
            }

            .team-card-shell.is-support .team-card {
              box-shadow:
                0 28px 70px rgba(0, 0, 0, 0.5),
                0 0 10px rgba(0, 217, 255, 0.16),
                inset 0 0 24px rgba(0, 217, 255, 0.05);
            }

            .team-card-shell:hover .team-card,
            .team-card-shell.is-hovered .team-card {
              box-shadow:
                0 55px 120px rgba(0, 0, 0, 0.62),
                0 0 20px rgba(0, 217, 255, 0.85),
                0 0 42px rgba(0, 217, 255, 0.65),
                0 0 80px rgba(255, 0, 170, 0.34),
                inset 0 0 28px rgba(0, 217, 255, 0.08);
            }

            .team-card-shell.is-support:hover,
            .team-card-shell.is-support.is-hovered {
              z-index: 50;
            }
          `}</style>
        </section>

        <section className="relative mx-auto mt-12 max-w-7xl overflow-hidden rounded-[1.35rem] border border-primary/25 bg-[#0d1320]/72 p-4 shadow-[0_0_28px_rgba(0,217,255,0.14)] backdrop-blur-xl sm:p-6 lg:p-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_15%,rgba(0,217,255,0.16),transparent_20rem),radial-gradient(circle_at_95%_20%,rgba(255,0,255,0.12),transparent_24rem)]" />

          <div className="relative z-10 grid gap-8 lg:grid-cols-[0.82fr_1.45fr] lg:items-start">
            <div className="grid gap-4 text-center sm:text-left">
              <span className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                Stack del proyecto
              </span>

              <h2 className="text-[clamp(1.7rem,4vw,2.5rem)] font-black leading-tight text-white">
                Tecnologías manejadas por el equipo de desarrollo
              </h2>

              <p className="text-sm leading-6 text-slate-300 sm:max-w-2xl lg:max-w-none">
                Conjunto de herramientas, librerías, servicios e integraciones utilizadas para construir SynapseCode en frontend, backend, microservicios, tiempo real, IA, pagos, documentación y despliegue local.
              </p>

              <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
                <div className="rounded-2xl border border-primary/20 bg-primary/10 p-4">
                  <p className="text-2xl font-black text-white">{totalTechnologies}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                    Tecnologías
                  </p>
                </div>

                <div className="rounded-2xl border border-accent/20 bg-accent/10 p-4">
                  <p className="text-2xl font-black text-white">{technologyGroups.length}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                    Áreas
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {technologyGroups.map((group, index) => (
                <article
                  key={group.title}
                  className={cn(
                    'group relative overflow-hidden rounded-2xl border bg-[#080d18]/72 p-4 shadow-[0_18px_45px_rgba(0,0,0,0.28)] backdrop-blur-md transition-all duration-300',
                    index === 0
                      ? 'border-primary/40 sm:col-span-2 xl:col-span-1'
                      : 'border-primary/20 hover:border-primary/45',
                  )}
                >
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(0,217,255,0.14),transparent_13rem),radial-gradient(circle_at_100%_100%,rgba(255,0,255,0.1),transparent_14rem)] opacity-70 transition-opacity group-hover:opacity-100" />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.18em] text-primary/80">
                          0{index + 1}
                        </p>
                        <h3 className="mt-1 text-base font-black leading-tight text-white">
                          {group.title}
                        </h3>
                      </div>

                      <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
                        {group.technologies.length}
                      </span>
                    </div>

                    <p className="mt-3 min-h-12 text-sm leading-6 text-slate-300">
                      {group.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-[0.72rem] font-semibold leading-none text-primary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <aside className="mx-auto mt-12 flex max-w-5xl flex-col gap-4 rounded-2xl border border-primary/20 bg-[#0d1320]/70 p-5 shadow-[0_0_24px_rgba(0,217,255,0.12)] backdrop-blur-xl sm:flex-row sm:items-center">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-primary/40 bg-primary/10 text-primary">
            <UsersRound className="h-6 w-6" />
          </div>

          <div>
            <h2 className="text-lg font-black text-white">Un equipo, una visión</h2>

            <h2 className="mt-1 text-sm leading-6 text-slate-300">
              Revolucionar la enseñanza de la programación con herramientas inteligentes que hagan el aprendizaje más justo, eficiente y accesible.
            </h2>
          </div>
        </aside>
      </main>
    </div>
  )
}
