import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react'
import {
  ArrowRight,
  Braces,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { BottomNav } from './components/ui/BottomNav'
import { DetailModal } from './components/ui/DetailModal'
import { LoadingScreen } from './components/ui/LoadingScreen'
import { useSceneStore } from './store/useSceneStore'
import { enableAudio, playClickSound } from './utils/soundManager'

const SceneExperience = lazy(() =>
  import('./components/canvas/SceneExperience').then((module) => ({
    default: module.SceneExperience,
  })),
)

const introFloatingIcons = [
  {
    Icon: Code2,
    className: 'left-[8%] top-[8%] size-7 text-cyan-100 opacity-[0.08]',
    duration: '8s',
    delay: '-2s',
  },
  {
    Icon: Terminal,
    className: 'right-[9%] top-[14%] size-6 text-white opacity-[0.07]',
    duration: '11s',
    delay: '-5s',
  },
  {
    Icon: Cpu,
    className:
      'bottom-[10%] left-[7%] size-8 text-sky-100 opacity-[0.08] blur-[1px]',
    duration: '10s',
    delay: '-3s',
  },
  {
    Icon: Database,
    className: 'bottom-[12%] right-[8%] size-7 text-cyan-100 opacity-[0.09]',
    duration: '7s',
    delay: '-1s',
  },
  {
    Icon: GitBranch,
    className:
      'left-[7%] top-[46%] hidden size-8 text-sky-100 opacity-[0.07] blur-[1px] sm:block',
    duration: '12s',
    delay: '-7s',
  },
  {
    Icon: Sparkles,
    className:
      'right-[8%] top-[44%] hidden size-6 text-amber-100 opacity-[0.13] sm:block',
    duration: '6s',
    delay: '-4s',
  },
  {
    Icon: Braces,
    className:
      'bottom-[18%] left-[18%] hidden size-9 text-cyan-100 opacity-[0.08] blur-[1px] sm:block',
    duration: '9s',
    delay: '-6s',
  },
]

function App() {
  const [hasEntered, setHasEntered] = useState(false)
  const [sceneReady, setSceneReady] = useState(false)
  const activeTarget = useSceneStore((state) => state.activeTarget)
  const setActiveTarget = useSceneStore((state) => state.setActiveTarget)
  const setHoveredItem = useSceneStore((state) => state.setHoveredItem)
  const cursorGlowRef = useRef<HTMLDivElement>(null)
  const cursorTrailRef = useRef<HTMLDivElement>(null)
  const cursorIconRef = useRef<HTMLDivElement>(null)
  const identityCardRef = useRef<HTMLElement>(null)
  const handleSceneReady = useCallback(() => setSceneReady(true), [])

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (!hasEntered) return

    const glow = cursorGlowRef.current
    const trail = cursorTrailRef.current
    const icon = cursorIconRef.current
    if (!glow || !trail || !icon) return

    if (event.pointerType === 'touch') {
      glow.style.opacity = '0'
      trail.style.opacity = '0'
      icon.style.opacity = '0'
      identityCardRef.current?.style.setProperty(
        '--identity-rotate-x',
        '0deg',
      )
      identityCardRef.current?.style.setProperty(
        '--identity-rotate-y',
        '0deg',
      )
      event.currentTarget.removeAttribute('data-cursor-active')
      return
    }

    const isFirstMove = event.currentTarget.dataset.cursorActive !== 'true'
    const cursorElements = [glow, trail, icon]
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = `${event.clientX - bounds.left}px`
    const y = `${event.clientY - bounds.top}px`
    if (isFirstMove) {
      cursorElements.forEach((element) => {
        element.style.transition = 'none'
      })
    }

    cursorElements.forEach((element) => {
      element.style.setProperty('--cursor-x', x)
      element.style.setProperty('--cursor-y', y)
      element.style.opacity = '1'
    })

    const identityCard = identityCardRef.current
    if (identityCard) {
      const cardBounds = identityCard.getBoundingClientRect()
      const isOverIdentityCard =
        event.clientX >= cardBounds.left &&
        event.clientX <= cardBounds.right &&
        event.clientY >= cardBounds.top &&
        event.clientY <= cardBounds.bottom

      if (
        isOverIdentityCard &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        const horizontalPosition =
          (event.clientX - cardBounds.left) / cardBounds.width - 0.5
        const verticalPosition =
          (event.clientY - cardBounds.top) / cardBounds.height - 0.5
        identityCard.style.setProperty(
          '--identity-rotate-x',
          `${-verticalPosition * 4}deg`,
        )
        identityCard.style.setProperty(
          '--identity-rotate-y',
          `${horizontalPosition * 4}deg`,
        )
      } else {
        identityCard.style.setProperty('--identity-rotate-x', '0deg')
        identityCard.style.setProperty('--identity-rotate-y', '0deg')
      }
    }

    event.currentTarget.setAttribute('data-cursor-active', 'true')

    if (isFirstMove) {
      requestAnimationFrame(() => {
        cursorElements.forEach((element) =>
          element.style.removeProperty('transition'),
        )
      })
    }
  }

  function handlePointerLeave(event: PointerEvent<HTMLElement>) {
    cursorGlowRef.current?.style.setProperty('opacity', '0')
    cursorTrailRef.current?.style.setProperty('opacity', '0')
    cursorIconRef.current?.style.setProperty('opacity', '0')
    identityCardRef.current?.style.setProperty('--identity-rotate-x', '0deg')
    identityCardRef.current?.style.setProperty('--identity-rotate-y', '0deg')
    event.currentTarget.removeAttribute('data-cursor-active')
  }

  useEffect(() => {
    function unlockAudio() {
      enableAudio()
      window.removeEventListener('pointerdown', unlockAudio)
      window.removeEventListener('keydown', unlockAudio)
    }

    window.addEventListener('pointerdown', unlockAudio)
    window.addEventListener('keydown', unlockAudio)
    enableAudio()
    return () => {
      window.removeEventListener('pointerdown', unlockAudio)
      window.removeEventListener('keydown', unlockAudio)
    }
  }, [])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (activeTarget === 'overview') return

      document.body.style.cursor = 'default'
      setHoveredItem(null)
      playClickSound()
      setActiveTarget('overview')
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeTarget, setActiveTarget, setHoveredItem])

  return (
    <main
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-dvh min-h-[420px] w-full overflow-hidden bg-slate-950 text-slate-100"
    >
      <Suspense
        fallback={
          <div
            className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950 text-xs font-semibold tracking-[0.25em] text-amber-200"
            role="status"
          >
            MENYIAPKAN RUANGAN
          </div>
        }
      >
        <SceneExperience onReady={handleSceneReady} />
      </Suspense>
      {activeTarget !== 'overview' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-slate-950/25 md:bg-gradient-to-l md:from-slate-950/40 md:via-slate-950/20 md:to-transparent"
        />
      )}
      <div ref={cursorTrailRef} aria-hidden="true" className="cursor-trail" />
      <div ref={cursorGlowRef} aria-hidden="true" className="cursor-glow" />
      <div ref={cursorIconRef} aria-hidden="true" className="cursor-icon" />
      <div
        aria-hidden={hasEntered}
        className={`intro-screen absolute inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/45 px-5 py-10 backdrop-blur-lg transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.2,0.7,0.25,1)] ${
          hasEntered
            ? 'pointer-events-none scale-[1.04] opacity-0'
            : 'scale-100 opacity-100'
        }`}
      >
        <div aria-hidden="true" className="intro-particles">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div aria-hidden="true" className="intro-floating-icons">
          {introFloatingIcons.map(({ Icon, className, delay, duration }) => (
            <Icon
              key={className}
              className={`intro-floating-icon absolute ${className}`}
              style={{ animationDelay: delay, animationDuration: duration }}
              strokeWidth={1.2}
            />
          ))}
        </div>
        <div
          aria-hidden={hasEntered}
          className="intro-content relative z-10 flex w-full max-w-md flex-col items-center text-center"
        >
          <div className="intro-logo-wrap intro-stagger">
            <span aria-hidden="true" className="intro-logo-glow" />
            <img
              src="/FE-nobg.png"
              alt=""
              className="relative z-10 size-24 object-contain drop-shadow-[0_0_14px_rgba(251,191,36,0.16)] sm:size-28"
            />
          </div>
          <p
            className="intro-stagger mt-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-amber-200/75"
            style={{ animationDelay: '120ms' }}
          >
            Portofolio Interaktif
          </p>
          <h1
            className="intro-stagger mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            style={{ animationDelay: '240ms' }}
          >
            Fikri Egnafis
          </h1>
          <p
            className="intro-stagger mt-2 text-sm text-slate-300"
            style={{ animationDelay: '360ms' }}
          >
            Full-Stack Developer · AI &amp; ML
          </p>
          <div
            className="intro-stagger relative mt-9 h-12 w-56"
            style={{ animationDelay: '500ms' }}
          >
            <div
              aria-hidden={sceneReady}
              className={`absolute inset-x-0 top-4 transition-all duration-500 ${
                sceneReady
                  ? 'pointer-events-none -translate-y-2 opacity-0'
                  : 'translate-y-0 opacity-100'
              }`}
            >
              <LoadingScreen />
            </div>
            <div
              aria-hidden={!sceneReady || hasEntered}
              className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                sceneReady
                  ? 'translate-y-0 opacity-100'
                  : 'pointer-events-none translate-y-2 opacity-0'
              }`}
            >
              <button
                type="button"
                disabled={!sceneReady || hasEntered}
                onClick={() => {
                  playClickSound()
                  setHasEntered(true)
                }}
                className="intro-button group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-amber-200/30 bg-amber-200/10 px-6 py-3 text-sm font-semibold text-amber-100 transition hover:border-amber-100/60 hover:bg-amber-200/20 hover:shadow-[0_0_22px_rgba(251,191,36,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-wait"
              >
                <span
                  aria-hidden="true"
                  className="intro-button-shimmer"
                />
                <span className="relative z-10">Eksplor Ruangan</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="relative z-10 transition-transform group-hover:translate-x-1"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
      {hasEntered && (
        <>
          <header
            ref={identityCardRef}
            className={`identity-card pointer-events-none absolute left-3 top-3 z-10 w-[min(22rem,calc(100%-1.5rem))] rounded-2xl border border-white/10 bg-slate-950/65 p-2.5 shadow-xl shadow-black/25 backdrop-blur-xl sm:left-6 sm:top-6 sm:p-4 ${
              activeTarget !== 'overview' ? 'max-md:hidden' : ''
            }`}
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <img
                src="/FE-nobg.png"
                alt=""
                aria-hidden="true"
                className="size-10 shrink-0 object-contain drop-shadow-[0_0_8px_rgba(251,191,36,0.2)] sm:size-14"
              />
              <div className="min-w-0">
                <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-amber-200/80 sm:text-[10px] sm:tracking-[0.2em]">
                  Portofolio Interaktif
                </p>
                <h1 className="mt-0.5 truncate text-sm font-semibold text-white sm:text-base">
                  Fikri Egnafis
                </h1>
                <p className="mt-0.5 truncate text-[11px] text-slate-400 sm:text-xs">
                  Full-Stack Developer
                </p>
              </div>
            </div>
            <div className="mt-3 hidden flex-wrap items-center gap-x-2 gap-y-1 border-t border-white/8 pt-2.5 text-[11px] text-slate-400 sm:flex">
              <span>Seret untuk memutar</span>
              <span className="size-1 rounded-full bg-amber-200/70" />
              <span>Scroll untuk zoom</span>
            </div>
          </header>
          <DetailModal />
          <BottomNav />
        </>
      )}
    </main>
  )
}

export default App
