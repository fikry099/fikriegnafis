import { useEffect, useState } from 'react'
import { useProgress } from '@react-three/drei'
import { RoomScene } from './RoomScene'

interface SceneExperienceProps {
  onReady: () => void
}

export function SceneExperience({ onReady }: SceneExperienceProps) {
  const [ready, setReady] = useState(false)
  const { active } = useProgress()

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (ready && !active) onReady()
  }, [active, onReady, ready])

  return <RoomScene />
}
