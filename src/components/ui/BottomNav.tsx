import {
  Award,
  Briefcase,
  Cpu,
  Folder,
  RotateCcw,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import { useSceneStore } from '../../store/useSceneStore'
import { playClickSound } from '../../utils/soundManager'
import type { SceneTarget } from '../../types/portfolio'

const navigationItems: {
  label: string
  target: SceneTarget
  Icon: LucideIcon
}[] = [
  { label: 'Proyek', target: 'monitor', Icon: Folder },
  { label: 'Sertifikat', target: 'corkboard', Icon: Award },
  { label: 'Keahlian & Teknologi', target: 'server', Icon: Cpu },
  { label: 'Tentang Saya', target: 'phone', Icon: UserRound },
  { label: 'Pengalaman', target: 'map', Icon: Briefcase },
  { label: 'Tampilan Awal', target: 'overview', Icon: RotateCcw },
]

export function BottomNav() {
  const activeTarget = useSceneStore((state) => state.activeTarget)
  const setActiveTarget = useSceneStore((state) => state.setActiveTarget)
  const setHoveredItem = useSceneStore((state) => state.setHoveredItem)

  return (
    <nav
      aria-label="Navigasi portofolio"
      className={`absolute inset-x-2 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-20 mx-auto grid w-[calc(100%-1rem)] max-w-[calc(100%-1rem)] grid-cols-5 gap-1 rounded-2xl border border-white/10 bg-slate-950/80 p-1.5 shadow-2xl backdrop-blur-xl sm:inset-x-3 sm:bottom-3 sm:flex sm:w-fit sm:max-w-[calc(100%-1.5rem)] sm:items-center sm:gap-2 ${
        activeTarget !== 'overview' ? 'max-md:hidden' : ''
      }`}
    >
      {navigationItems.map(({ label, target, Icon }) => {
        const isActive = target !== 'overview' && activeTarget === target

        return (
          <button
            key={target}
            type="button"
            aria-label={label}
            aria-pressed={isActive}
            title={label}
            onClick={() => {
              document.body.style.cursor = 'default'
              setHoveredItem(null)
              playClickSound()
              setActiveTarget(target)
            }}
            className={`flex min-h-12 w-full items-center justify-center rounded-xl px-2 py-1.5 text-center text-[10px] font-medium leading-3 transition-colors sm:min-h-0 sm:w-auto sm:gap-2 sm:px-3.5 sm:py-2.5 sm:text-sm ${
              target === 'overview' ? 'max-sm:hidden' : ''
            } ${
              isActive
                ? 'bg-amber-300/15 text-amber-200'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Icon
              aria-hidden="true"
              className="size-7 shrink-0 sm:size-4"
            />
            <span className="sr-only sm:not-sr-only">{label}</span>
          </button>
        )
      })}
    </nav>
  )
}
