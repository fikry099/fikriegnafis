import { Html } from '@react-three/drei'
import type { PropsWithChildren } from 'react'
import gsap from 'gsap'
import { useEffect, useMemo, useRef } from 'react'
import { Group, MeshStandardMaterial, Object3D } from 'three'
import {
  createCertificateTexture,
  createIndonesiaMapTexture,
  createPhoneLockscreenTexture,
  createServerLabelTexture,
  updatePhoneLockscreenTime,
} from './canvasTextures'
import { useSceneStore } from '../../store/useSceneStore'
import { playClickSound, playHoverSound } from '../../utils/soundManager'
import type { InteractiveTarget } from '../../types/portfolio'

const certificateDesigns = [
  { heading: '4TH PLACE', accent: '#a46c3d', seal: '4' },
  { heading: 'CODE 6.0', accent: '#476f8c', seal: 'C' },
  { heading: 'DICODING', accent: '#60816a', seal: 'D' },
  { heading: 'GEMASTIK', accent: '#75638e', seal: 'G' },
]

const targetLabels: Record<InteractiveTarget, string> = {
  monitor: 'Proyek',
  corkboard: 'Sertifikat',
  phone: 'Tentang Saya',
  server: 'Keahlian & Teknologi',
  map: 'Pengalaman',
}

const editorLines = [
  { indent: 0, width: 0.58, color: '#60a5fa' },
  { indent: 0.09, width: 0.42, color: '#c084fc' },
  { indent: 0.04, width: 0.52, color: '#34d399' },
  { indent: 0.15, width: 0.35, color: '#93c5fd' },
  { indent: 0, width: 0.47, color: '#c084fc' },
  { indent: 0.1, width: 0.4, color: '#34d399' },
]

interface InteractiveGroupProps extends PropsWithChildren {
  name: string
  target: InteractiveTarget
  labelPosition: [number, number, number]
  position?: [number, number, number]
}

function isInsideGroup(object: Object3D, group: Group) {
  let currentObject: Object3D | null = object
  while (currentObject) {
    if (currentObject === group) return true
    currentObject = currentObject.parent
  }
  return false
}

function InteractiveGroup({
  name,
  target,
  labelPosition,
  position,
  children,
}: InteractiveGroupProps) {
  const setActiveTarget = useSceneStore((state) => state.setActiveTarget)
  const setHoveredItem = useSceneStore((state) => state.setHoveredItem)
  const activeTarget = useSceneStore((state) => state.activeTarget)
  const hoveredItem = useSceneStore((state) => state.hoveredItem)
  const groupRef = useRef<Group | null>(null)
  const isHovered = useRef(false)

  return (
    <group
      ref={groupRef}
      name={name}
      position={position}
      onClick={(event) => {
        event.stopPropagation()
        playClickSound()
        setActiveTarget(target)
      }}
      onPointerOut={(event) => {
        const group = groupRef.current
        if (
          group &&
          event.intersections.some(({ object }) => isInsideGroup(object, group))
        ) {
          return
        }

        isHovered.current = false
        const currentHoveredItem = useSceneStore.getState().hoveredItem
        if (currentHoveredItem === target) {
          document.body.style.cursor = 'default'
          setHoveredItem(null)
        } else if (currentHoveredItem === null) {
          document.body.style.cursor = 'default'
        }
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        document.body.style.cursor = 'pointer'
        if (!isHovered.current) playHoverSound()
        isHovered.current = true
        setHoveredItem(target)
      }}
    >
      {children}
      {activeTarget === 'overview' && hoveredItem === target && (
        <Html
          center
          position={labelPosition}
          occlude={false}
          style={{ pointerEvents: 'none' }}
        >
          <div className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-sky-300/25 bg-slate-950/90 px-3 py-1.5 text-xs font-medium text-slate-100 shadow-lg shadow-sky-500/10 backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-sky-300 shadow-[0_0_8px_2px_rgba(56,189,248,0.65)]" />
            {targetLabels[target]}
          </div>
        </Html>
      )}
    </group>
  )
}

function Monitor() {
  const highlighted = useSceneStore(
    (state) =>
      state.activeTarget === 'monitor' || state.hoveredItem === 'monitor',
  )

  return (
    <InteractiveGroup
      name="monitor"
      target="monitor"
      position={[0, 0, -2.75]}
      labelPosition={[0, 2.78, 0]}
    >
      <group position={[0, 0.2, 0]}>
        <mesh position={[0, 1.92, -0.08]}>
          <boxGeometry args={[2.8, 1.52, 0.12]} />
          <meshStandardMaterial
            color={highlighted ? '#475569' : '#202a38'}
            emissive="#3b82f6"
            emissiveIntensity={highlighted ? 0.25 : 0.08}
            roughness={0.55}
          />
        </mesh>
        <mesh position={[0, 1.92, -0.005]}>
          <boxGeometry args={[2.65, 1.37, 0.025]} />
          <meshStandardMaterial
            color="#101b2a"
            emissive="#12344a"
            emissiveIntensity={highlighted ? 0.8 : 0.48}
            roughness={0.24}
          />
        </mesh>
        <mesh position={[-1.05, 2.46, 0.02]}>
          <boxGeometry args={[0.2, 0.035, 0.008]} />
          <meshStandardMaterial
            color="#2563eb"
            emissive="#38bdf8"
            emissiveIntensity={0.55}
          />
        </mesh>
        <mesh position={[-1.17, 1.91, 0.02]}>
          <boxGeometry args={[0.075, 0.92, 0.008]} />
          <meshStandardMaterial color="#17283c" />
        </mesh>
        {editorLines.map(({ indent, width, color }, line) => (
          <mesh
            key={line}
            position={[-0.91 + indent, 2.28 - line * 0.14, 0.025]}
          >
            <boxGeometry args={[width * 1.2, 0.028, 0.008]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.42}
            />
          </mesh>
        ))}
        <mesh position={[0.7, 2.36, 0.02]}>
          <boxGeometry args={[0.9, 0.045, 0.008]} />
          <meshStandardMaterial
            color="#b4d7f0"
            emissive="#60a5fa"
            emissiveIntensity={0.34}
          />
        </mesh>
        <mesh position={[0.17, 1.92, 0.02]}>
          <boxGeometry args={[0.015, 0.96, 0.008]} />
          <meshStandardMaterial color="#294057" />
        </mesh>
        {[0.36, 0.72, 1.08].map((x, card) => (
          <group key={x}>
            <mesh position={[x, 1.91, 0.02]}>
              <boxGeometry args={[0.3, 0.42, 0.012]} />
              <meshStandardMaterial
                color={card === 1 ? '#1c3850' : '#1a2c3f'}
                emissive="#38bdf8"
                emissiveIntensity={0.12}
              />
            </mesh>
            <mesh position={[x, 2.02, 0.03]}>
              <boxGeometry args={[0.19, 0.025, 0.008]} />
              <meshStandardMaterial
                color={card === 1 ? '#fbbf77' : '#60a5fa'}
                emissive={card === 1 ? '#ffb347' : '#60a5fa'}
                emissiveIntensity={0.46}
              />
            </mesh>
            <mesh position={[x, 1.82, 0.03]}>
              <boxGeometry args={[0.22, 0.018, 0.008]} />
              <meshStandardMaterial color="#8ba2b8" />
            </mesh>
          </group>
        ))}
      </group>
      <mesh position={[0, 1.53, -0.08]}>
        <boxGeometry args={[0.12, 0.6, 0.12]} />
        <meshStandardMaterial color="#343b46" metalness={0.55} />
      </mesh>
      <mesh position={[0, 1.2, 0.01]}>
        <boxGeometry args={[0.48, 0.06, 0.36]} />
        <meshStandardMaterial color="#343b46" metalness={0.55} />
      </mesh>
    </InteractiveGroup>
  )
}

function Corkboard() {
  const highlighted = useSceneStore(
    (state) =>
      state.activeTarget === 'corkboard' || state.hoveredItem === 'corkboard',
  )
  const certificateTextures = useMemo(
    () => certificateDesigns.map((design) => createCertificateTexture(design)),
    [],
  )

  useEffect(
    () => () => certificateTextures.forEach((texture) => texture.dispose()),
    [certificateTextures],
  )

  return (
    <InteractiveGroup
      name="corkboard"
      target="corkboard"
      labelPosition={[-4.82, 4.12, 0.35]}
    >
      <group position={[-4.82, 2.8, 0.35]}>
        <mesh position={[0.09, 0, 0]}>
          <boxGeometry args={[0.22, 2.35, 2.85]} />
          <meshStandardMaterial color="#3a2c2a" roughness={0.72} />
        </mesh>
        <mesh position={[0.22, 0, 0]}>
          <boxGeometry args={[0.12, 2.1, 2.6]} />
          <meshStandardMaterial
            color={highlighted ? '#a16e42' : '#765136'}
            emissive="#f59e0b"
            emissiveIntensity={highlighted ? 0.16 : 0.025}
            roughness={0.9}
          />
        </mesh>
        {[
          [-0.38, 0.38],
          [0.36, -0.26],
          [0.35, 0.48],
          [-0.42, -0.43],
        ].map(([y, z], index) => (
          <group key={index}>
            <mesh position={[0.3, y, z]}>
              <boxGeometry args={[0.035, 0.56, 0.42]} />
              <meshStandardMaterial color="#d7ccb7" roughness={0.85} />
            </mesh>
            <mesh
              position={[0.322, y, z]}
              rotation={[0, Math.PI / 2, 0]}
            >
              <planeGeometry args={[0.42, 0.56]} />
              <meshStandardMaterial
                map={certificateTextures[index]}
                roughness={0.88}
              />
            </mesh>
          </group>
        ))}
        {[
          [-0.4, 0.38],
          [0.34, -0.26],
          [0.33, 0.48],
          [-0.44, -0.43],
        ].map(([y, z], index) => (
          <mesh key={index} position={[0.33, y + 0.16, z]}>
            <sphereGeometry args={[0.045, 8, 6]} />
            <meshStandardMaterial
              color={index % 2 === 0 ? '#d97745' : '#60a5fa'}
              metalness={0.35}
            />
          </mesh>
        ))}
        <mesh position={[0.35, -0.04, -0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.009, 0.009, 0.92, 6]} />
          <meshStandardMaterial
            color="#a94442"
            emissive="#7f292c"
            emissiveIntensity={0.2}
          />
        </mesh>
        <mesh
          position={[0.35, 0.12, -0.04]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.007, 0.007, 0.72, 6]} />
          <meshStandardMaterial color="#b6544d" />
        </mesh>
        <group position={[0.34, 0.72, 0.96]} rotation={[0, 0.05, 0]}>
          <mesh>
            <boxGeometry args={[0.035, 0.48, 0.56]} />
            <meshStandardMaterial color="#e8c978" roughness={0.92} />
          </mesh>
          <mesh position={[0.022, 0.1, 0]}>
            <boxGeometry args={[0.008, 0.025, 0.3]} />
            <meshStandardMaterial color="#9d7644" />
          </mesh>
          <mesh position={[0.022, 0.02, 0]}>
            <boxGeometry args={[0.008, 0.018, 0.36]} />
            <meshStandardMaterial color="#9d7644" />
          </mesh>
          <mesh position={[0.022, -0.06, 0]}>
            <boxGeometry args={[0.008, 0.018, 0.26]} />
            <meshStandardMaterial color="#9d7644" />
          </mesh>
        </group>
      </group>
    </InteractiveGroup>
  )
}

function Phone() {
  const highlighted = useSceneStore(
    (state) => state.activeTarget === 'phone' || state.hoveredItem === 'phone',
  )
  const lockscreenTexture = useMemo(
    () => createPhoneLockscreenTexture(),
    [],
  )

  useEffect(() => {
    const refreshTime = () => updatePhoneLockscreenTime(lockscreenTexture)
    refreshTime()
    const timer = window.setInterval(refreshTime, 1000)

    return () => {
      window.clearInterval(timer)
      lockscreenTexture.dispose()
    }
  }, [lockscreenTexture])

  return (
    <InteractiveGroup
      name="phone"
      target="phone"
      position={[0, 0, -2.4]}
      labelPosition={[2, 2.08, 0.98]}
    >
      <group position={[2, 1.18, 0.98]} rotation={[-0.12, 0, 0]}>
        <mesh position={[0, 0.36, 0]}>
          <boxGeometry args={[0.42, 0.68, 0.07]} />
          <meshStandardMaterial
            color="#10151c"
            emissive="#60a5fa"
            emissiveIntensity={highlighted ? 0.2 : 0.035}
            metalness={0.35}
            roughness={0.42}
          />
        </mesh>
        <mesh position={[0, 0.36, 0.041]}>
          <planeGeometry args={[0.35, 0.57]} />
          <meshStandardMaterial
            map={lockscreenTexture}
            emissiveMap={lockscreenTexture}
            emissive="#637e95"
            emissiveIntensity={highlighted ? 0.45 : 0.22}
            roughness={0.28}
          />
        </mesh>
        <mesh position={[0, 0.07, -0.07]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[0.31, 0.08, 0.3]} />
          <meshStandardMaterial color="#414956" metalness={0.45} roughness={0.48} />
        </mesh>
        <mesh position={[0, 0.22, -0.09]} rotation={[-0.28, 0, 0]}>
          <boxGeometry args={[0.24, 0.3, 0.045]} />
          <meshStandardMaterial color="#343c49" metalness={0.4} roughness={0.5} />
        </mesh>
      </group>
    </InteractiveGroup>
  )
}

function ServerIndicator({
  x,
  y,
  phase,
  color,
}: {
  x: number
  y: number
  phase: number
  color: string
}) {
  const materialRef = useRef<MeshStandardMaterial | null>(null)

  useEffect(() => {
    const material = materialRef.current
    if (!material) return

    const pulse = gsap.to(material, {
      emissiveIntensity: 1.9,
      duration: 0.8,
      delay: phase,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    })

    return () => {
      pulse.kill()
    }
  }, [phase])

  return (
    <mesh position={[x, y, 0.445]}>
      <sphereGeometry args={[0.035, 8, 6]} />
      <meshStandardMaterial
        ref={materialRef}
        color={color}
        emissive={color}
        emissiveIntensity={0.45}
      />
    </mesh>
  )
}

function Server() {
  const highlighted = useSceneStore(
    (state) => state.activeTarget === 'server' || state.hoveredItem === 'server',
  )
  const serverLabelTexture = useMemo(() => createServerLabelTexture(), [])

  useEffect(() => () => serverLabelTexture.dispose(), [serverLabelTexture])

  return (
    <InteractiveGroup
      name="server"
      target="server"
      position={[0, 0, -1.7]}
      labelPosition={[-3.05, 1.92, 0.15]}
    >
      <group position={[-3.05, 0.04, 0.15]}>
        <mesh position={[0, 0.84, 0]}>
          <boxGeometry args={[0.82, 1.62, 0.76]} />
          <meshStandardMaterial
            color={highlighted ? '#465469' : '#30394a'}
            emissive="#60a5fa"
            emissiveIntensity={highlighted ? 0.12 : 0.015}
            metalness={0.45}
            roughness={0.55}
          />
        </mesh>
        {[0.42, 0.84, 1.26].map((y) => (
          <mesh key={y} position={[0, y, 0.39]}>
            <boxGeometry args={[0.66, 0.31, 0.035]} />
            <meshStandardMaterial color="#222d3b" metalness={0.25} />
          </mesh>
        ))}
        {[0.42, 0.84, 1.26].flatMap((bayY) =>
          [-0.07, -0.025, 0.025, 0.07].map((offset) => (
            <mesh
              key={`${bayY}-${offset}`}
              position={[-0.06, bayY + offset, 0.418]}
            >
              <boxGeometry args={[0.28, 0.009, 0.008]} />
              <meshStandardMaterial color="#566274" roughness={0.7} />
            </mesh>
          )),
        )}
        {[0.18, 0.3].flatMap((x, index) => [
          <ServerIndicator
            key={`green-${x}`}
            x={x}
            y={1.35}
            color="#4ade80"
            phase={index * 0.12}
          />,
          <ServerIndicator
            key={`blue-${x}`}
            x={x}
            y={1.2}
            color="#60a5fa"
            phase={0.55 + index * 0.12}
          />,
        ])}
        <mesh position={[-0.06, 1.52, 0.405]}>
          <boxGeometry args={[0.38, 0.13, 0.035]} />
          <meshStandardMaterial color="#202a38" roughness={0.7} />
        </mesh>
        <mesh position={[-0.06, 1.52, 0.425]}>
          <planeGeometry args={[0.34, 0.1]} />
          <meshStandardMaterial
            map={serverLabelTexture}
            emissive="#536b7d"
            emissiveIntensity={0.32}
          />
        </mesh>
      </group>
    </InteractiveGroup>
  )
}

function Map() {
  const highlighted = useSceneStore(
    (state) => state.activeTarget === 'map' || state.hoveredItem === 'map',
  )
  const mapTexture = useMemo(() => createIndonesiaMapTexture(), [])

  useEffect(() => () => mapTexture.dispose(), [mapTexture])

  return (
    <InteractiveGroup
      name="map"
      target="map"
      labelPosition={[-0.55, 4.92, -3.82]}
    >
      <group position={[-0.55, 3.85, -3.82]}>
        <mesh>
          <boxGeometry args={[2.75, 1.85, 0.18]} />
          <meshStandardMaterial
            color={highlighted ? '#566251' : '#38443c'}
            emissive="#a3b18a"
            emissiveIntensity={highlighted ? 0.14 : 0.02}
            roughness={0.85}
          />
        </mesh>
        <mesh position={[0, 0, 0.11]}>
          <boxGeometry args={[2.48, 1.58, 0.05]} />
          <meshStandardMaterial color="#c7b995" roughness={0.92} />
        </mesh>
        <mesh position={[0, 0, 0.14]}>
          <planeGeometry args={[2.48, 1.58]} />
          <meshStandardMaterial
            map={mapTexture}
            emissive="#6c7654"
            emissiveIntensity={highlighted ? 0.22 : 0.08}
            roughness={0.92}
          />
        </mesh>
        <mesh position={[-0.22, -0.29, 0.18]}>
          <cylinderGeometry args={[0.018, 0.035, 0.12, 8]} />
          <meshStandardMaterial
            color="#f4a261"
            emissive="#ffb347"
            emissiveIntensity={0.6}
          />
        </mesh>
        <mesh position={[-0.22, -0.22, 0.19]}>
          <sphereGeometry args={[0.065, 10, 8]} />
          <meshStandardMaterial
            color="#d78350"
            emissive="#ffb347"
            emissiveIntensity={0.8}
          />
        </mesh>
      </group>
    </InteractiveGroup>
  )
}

export function InteractiveProps() {
  return (
    <group>
      <Monitor />
      <Corkboard />
      <Phone />
      <Server />
      <Map />
    </group>
  )
}
