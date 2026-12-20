import { OrbitControls } from '@react-three/drei'
import { Canvas, useThree } from '@react-three/fiber'
import gsap from 'gsap'
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentRef,
  type RefObject,
} from 'react'
import { DecorativeProps } from './DecorativeProps'
import type { WindowMood } from './DecorativeProps'
import { InteractiveProps } from './InteractiveProps'
import { createWoodFloorTexture } from './canvasTextures'
import { useSceneStore } from '../../store/useSceneStore'
import { playWhooshSound } from '../../utils/soundManager'
import type { SceneTarget } from '../../types/portfolio'

interface CameraPreset {
  position: [number, number, number]
  target: [number, number, number]
  focusOffset: [number, number, number]
  positionOffset?: [number, number, number]
}

const overviewAzimuth = {
  min: -Math.PI / 2,
  max: Math.PI / 2,
}
const mobileOverviewAzimuth = {
  min: -1.05,
  max: 1.05,
}
const maxCameraDistance = 8.5
const mobileMaxCameraDistance = 7

const cameraPresets: Record<SceneTarget, CameraPreset> = {
  overview: {
    position: [3.51, 2.87, 3.73],
    target: [2.25, 2.35, -0.2],
    focusOffset: [0, 0, 0],
  },
  monitor: {
    position: [0.1, 2.55, 0.1],
    target: [0, 2, -2.8],
    focusOffset: [2.05, 0, -0.05],
    positionOffset: [1.9, 0, -0.05],
  },
  corkboard: {
    position: [-1.6, 3.45, 0.45],
    target: [-4.18, 2.8, 0.35],
    focusOffset: [0.5, 0, -1],
    positionOffset: [-0.4, -0.1, 1.55],
  },
  phone: {
    position: [2.4, 2.05, 0.75],
    target: [2, 1.55, -1.42],
    focusOffset: [1.18, 0, -0.22],
    positionOffset: [0, 0, 0],
  },
  server: {
    position: [-2.55, 1.62, 0.9],
    target: [-3.05, 0.95, -1.55],
    focusOffset: [0.8, 0, 0],
    positionOffset: [0, 0, 0],
  },
  map: {
    position: [-0.55, 4.7, -0.7],
    target: [-0.55, 3.85, -3.82],
    focusOffset: [1.8, 0, 0],
  },
}

const mobileOverviewCamera: Pick<CameraPreset, 'position' | 'target'> = {
  position: [6.22, 3.27, 4.82],
  target: [2, 2.65, -0.2],
}

type ControlsInstance = ComponentRef<typeof OrbitControls>

interface CameraControllerProps {
  controlsRef: RefObject<ControlsInstance | null>
}

interface ResponsiveOrbitControlsProps {
  controlsRef: RefObject<ControlsInstance | null>
}

function ResponsiveOrbitControls({
  controlsRef,
}: ResponsiveOrbitControlsProps) {
  const aspect = useThree((state) => state.size.width / state.size.height)
  const isPortrait = aspect < 0.85

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      enablePan={false}
      enableRotate
      enableZoom
      minDistance={2}
      maxDistance={
        isPortrait ? mobileMaxCameraDistance : maxCameraDistance
      }
      minAzimuthAngle={
        isPortrait ? mobileOverviewAzimuth.min : overviewAzimuth.min
      }
      maxAzimuthAngle={
        isPortrait ? mobileOverviewAzimuth.max : overviewAzimuth.max
      }
      minPolarAngle={isPortrait ? 0.9 : 0.65}
      maxPolarAngle={Math.PI / 2 - 0.12}
      target={cameraPresets.overview.target}
    />
  )
}

function CameraController({ controlsRef }: CameraControllerProps) {
  const camera = useThree((state) => state.camera)
  const aspect = useThree((state) => state.size.width / state.size.height)
  const isPortrait = aspect < 0.85
  const maxDistance = isPortrait
    ? mobileMaxCameraDistance
    : maxCameraDistance
  const activeTarget = useSceneStore((state) => state.activeTarget)
  const setCameraTransitioning = useSceneStore(
    (state) => state.setCameraTransitioning,
  )
  const setActiveTarget = useSceneStore((state) => state.setActiveTarget)
  const cameraResetKey = useSceneStore((state) => state.cameraResetKey)
  const previousTarget = useRef(activeTarget)
  const zoomResetRequested = useRef(false)

  useEffect(() => {
    if (previousTarget.current !== activeTarget) {
      playWhooshSound()
      previousTarget.current = activeTarget
    }

    const controls = controlsRef.current
    if (!controls) return

    setCameraTransitioning(true)
    const preset = cameraPresets[activeTarget]
    const aspectScale = Math.min(aspect / 1.6, 1)
    const basePosition = preset.position.map(
      (coordinate, index) =>
        coordinate +
        (preset.positionOffset?.[index] ?? preset.focusOffset[index]) *
          aspectScale,
    )
    const mobileFocusTargetOffset =
      activeTarget !== 'overview' && aspect < 0.85 ? 0.8 : 0
    const isMobileOverview = activeTarget === 'overview' && aspect < 0.85
    const target = isMobileOverview
      ? mobileOverviewCamera.target
      : preset.target.map(
          (coordinate, index) =>
            coordinate +
            preset.focusOffset[index] * aspectScale -
            (index === 1 ? mobileFocusTargetOffset : 0),
        )
    const position = isMobileOverview
      ? mobileOverviewCamera.position
      : basePosition
    controls.enabled = false
    controls.minAzimuthAngle = -Infinity
    controls.maxAzimuthAngle = Infinity

    const transition = gsap.timeline({
      onComplete: () => {
        if (activeTarget === 'overview') {
          const azimuth = aspect < 0.85
            ? mobileOverviewAzimuth
            : overviewAzimuth
          controls.minAzimuthAngle = azimuth.min
          controls.maxAzimuthAngle = azimuth.max
        }
        controls.enableRotate = activeTarget === 'overview'
        controls.enableZoom = true
        controls.update()
        controls.enabled = true
        setCameraTransitioning(false)
        zoomResetRequested.current = false
      },
    })

    transition
      .to(
        camera.position,
        {
          x: position[0],
          y: position[1],
          z: position[2],
          duration: 1.15,
          ease: 'power3.inOut',
          onUpdate: () => controls.update(),
        },
        0,
      )
      .to(
        controls.target,
        {
          x: target[0],
          y: target[1],
          z: target[2],
          duration: 1.15,
          ease: 'power3.inOut',
          onUpdate: () => controls.update(),
        },
        0,
      )

    return () => {
      transition.kill()
    }
  }, [
    activeTarget,
    aspect,
    camera,
    cameraResetKey,
    controlsRef,
    setCameraTransitioning,
  ])

  useEffect(() => {
    const controls = controlsRef.current
    if (!controls) return

    let previousDistance = controls.getDistance()
    const handleControlsChange = () => {
      const distance = controls.getDistance()
      const zoomingOut = distance > previousDistance + 0.001
      previousDistance = distance

      if (
        !zoomingOut ||
        useSceneStore.getState().cameraTransitioning ||
        zoomResetRequested.current ||
        distance < maxDistance - 0.02
      ) {
        return
      }

      zoomResetRequested.current = true
      setActiveTarget('overview')
    }

    controls.addEventListener('change', handleControlsChange)
    return () => {
      controls.removeEventListener('change', handleControlsChange)
    }
  }, [controlsRef, maxDistance, setActiveTarget])

  return null
}

function RoomShell() {
  const floorTexture = useMemo(() => createWoodFloorTexture(), [])
  floorTexture.repeat.set(13.3, 9.9)

  useEffect(() => () => floorTexture.dispose(), [floorTexture])

  return (
    <group name="room-shell">
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3, -0.04, 0.25]}>
        <planeGeometry args={[22, 10.5]} />
        <meshStandardMaterial map={floorTexture} roughness={0.94} />
      </mesh>
      <mesh position={[1.6, 4, -4]}>
        <boxGeometry args={[13.2, 8, 0.18]} />
        <meshStandardMaterial color="#243044" roughness={0.92} />
      </mesh>
      <mesh position={[-5, 4, 0.25]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[8.5, 8, 0.18]} />
        <meshStandardMaterial color="#243044" roughness={0.92} />
      </mesh>
      <mesh position={[8.2, 4, 0.25]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[8.5, 8, 0.18]} />
        <meshStandardMaterial color="#243044" roughness={0.92} />
      </mesh>
      <mesh position={[1.6, 8, 0.25]}>
        <boxGeometry args={[56, 0.18, 56]} />
        <meshBasicMaterial color="#243044" />
      </mesh>
      <mesh position={[1.6, 7.88, 4.43]}>
        <boxGeometry args={[13.2, 0.24, 0.16]} />
        <meshStandardMaterial color="#202a3b" roughness={0.9} />
      </mesh>
      <mesh position={[1.6, 0.08, -3.86]}>
        <boxGeometry args={[13.2, 0.16, 0.12]} />
        <meshStandardMaterial color="#34323b" roughness={0.82} />
      </mesh>
      <mesh
        position={[-4.86, 0.08, 0.25]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <boxGeometry args={[8.5, 0.16, 0.12]} />
        <meshStandardMaterial color="#34323b" roughness={0.82} />
      </mesh>
      <mesh
        position={[8.11, 0.08, 0.25]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <boxGeometry args={[8.5, 0.16, 0.12]} />
        <meshStandardMaterial color="#34323b" roughness={0.82} />
      </mesh>
      <mesh position={[1.6, 7.12, -3.86]}>
        <boxGeometry args={[13.2, 0.035, 0.04]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={0.8}
        />
      </mesh>
      <mesh
        position={[-4.86, 7.12, 0.25]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <boxGeometry args={[8.5, 0.035, 0.04]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={0.8}
        />
      </mesh>
      <mesh
        position={[8.11, 7.12, 0.25]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <boxGeometry args={[8.5, 0.035, 0.04]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={0.8}
        />
      </mesh>
      <mesh position={[1.6, 7.02, 4.32]}>
        <boxGeometry args={[13.2, 0.035, 0.04]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={0.65}
        />
      </mesh>
    </group>
  )
}

function CeilingDownlights() {
  const positions: [number, number, number][] = [
    [-2.6, 7.87, -1.7],
    [0, 7.87, -1.7],
    [2.6, 7.87, -1.7],
    [-2.6, 7.87, 2],
    [2.6, 7.87, 2],
  ]

  return (
    <group name="ceiling-downlights">
      {positions.map(([x, y, z], index) => (
        <group key={index}>
          <mesh position={[x, y, z]}>
            <cylinderGeometry args={[0.16, 0.16, 0.035, 12]} />
            <meshStandardMaterial
              color="#d9c49b"
              emissive={index === 1 ? '#60a5fa' : '#ffcf83'}
              emissiveIntensity={1.2}
              roughness={0.4}
            />
          </mesh>
          <pointLight
            color={index === 1 ? '#9bbff0' : '#ffcf83'}
            intensity={2.8}
            distance={8.5}
            decay={2}
            position={[x, y - 0.2, z]}
          />
        </group>
      ))}
    </group>
  )
}

export function RoomScene() {
  const controlsRef = useRef<ControlsInstance | null>(null)
  const [deskLampOn, setDeskLampOn] = useState(true)
  const [bedsideLampOn, setBedsideLampOn] = useState(true)
  const [windowMood, setWindowMood] = useState<WindowMood>('night')

  return (
    <Canvas
      camera={{
        position: cameraPresets.overview.position,
        fov: 80,
        near: 0.1,
        far: 80,
      }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: 'low-power' }}
    >
      <color attach="background" args={['#0b101b']} />
      <fog attach="fog" args={['#0b101b', 18, 50]} />
      <hemisphereLight
        args={[
          windowMood === 'night' ? '#b5cbed' : '#8298ce',
          '#393142',
          0.92,
        ]}
      />
      <ambientLight color="#b4c6e1" intensity={0.62} />
      <directionalLight
        color="#dce7f5"
        intensity={2}
        position={[5, 8, 6]}
      />
      <pointLight
        color="#fbbf24"
        intensity={deskLampOn ? 8 : 0}
        distance={4.5}
        decay={2}
        position={[1.68, 2.26, -2.74]}
      />
      <pointLight
        color="#60a5fa"
        intensity={4}
        distance={4.5}
        decay={2}
        position={[0, 2.15, -2.8]}
      />
      <pointLight
        color="#38bdf8"
        intensity={2.2}
        distance={3.5}
        decay={2}
        position={[0, 1.3, -3.17]}
      />

      <RoomShell />
      <CeilingDownlights />
      <DecorativeProps
        deskLampOn={deskLampOn}
        bedsideLampOn={bedsideLampOn}
        windowMood={windowMood}
        onToggleDeskLamp={() => setDeskLampOn((isOn) => !isOn)}
        onToggleBedsideLamp={() => setBedsideLampOn((isOn) => !isOn)}
        onToggleWindowMood={() =>
          setWindowMood((mood) =>
            mood === 'night' ? 'midnight-blue' : 'night',
          )
        }
      />
      <InteractiveProps />

      <ResponsiveOrbitControls controlsRef={controlsRef} />
      <CameraController controlsRef={controlsRef} />
    </Canvas>
  )
}
