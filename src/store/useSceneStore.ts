import { create } from 'zustand'
import type { InteractiveTarget, SceneTarget } from '../types/portfolio'

interface SceneState {
  activeTarget: SceneTarget
  hoveredItem: InteractiveTarget | null
  cameraTransitioning: boolean
  cameraResetKey: number
  setActiveTarget: (target: SceneTarget) => void
  setHoveredItem: (target: InteractiveTarget | null) => void
  setCameraTransitioning: (transitioning: boolean) => void
}

export const useSceneStore = create<SceneState>((set) => ({
  activeTarget: 'overview',
  hoveredItem: null,
  cameraTransitioning: false,
  cameraResetKey: 0,
  setActiveTarget: (activeTarget) =>
    set((state) => ({
      activeTarget,
      hoveredItem: null,
      cameraResetKey: state.cameraResetKey + 1,
      cameraTransitioning: true,
    })),
  setHoveredItem: (hoveredItem) => set({ hoveredItem }),
  setCameraTransitioning: (cameraTransitioning) =>
    set({ cameraTransitioning }),
}))
