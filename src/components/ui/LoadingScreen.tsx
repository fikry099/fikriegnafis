import { useProgress } from '@react-three/drei'

export function LoadingScreen() {
  const { progress } = useProgress()
  const percentage = Math.round(progress)

  return (
    <div className="w-full" role="status" aria-live="polite">
      <span className="sr-only">Memuat ruang kerja 3D...</span>
      <div
        className="h-px overflow-hidden rounded-full bg-white/15"
        role="progressbar"
        aria-label="Memuat ruang kerja 3D"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-200 transition-[width] duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
