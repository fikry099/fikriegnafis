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
      className="absolute inset-x-3 bottom-3 z-20 mx-auto flex w-fit max-w-[calc(100%-1.5rem)] items-center gap-1 overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/75 p-1.5 shadow-2xl backdrop-blur-xl sm:gap-2"
    >
      {navigationItems.map(({ label, target, Icon }) => {
        const isActive = target !== 'overview' && activeTarget === target

        return (
          <button
            key={target}
            type="button"
            aria-pressed={isActive}
            onClick={() => {
              document.body.style.cursor = 'default'
              setHoveredItem(null)
              playClickSound()
              setActiveTarget(target)
            }}
            className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-medium transition-colors sm:px-3.5 sm:text-sm ${
              isActive
                ? 'bg-amber-300/15 text-amber-200'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Icon aria-hidden="true" size={16} />
            <span>{label}</span>
          </button>
        )
      })}
    </nav>
  )
}
