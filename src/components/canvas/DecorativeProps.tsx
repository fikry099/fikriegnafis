import { Html, Sparkles } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ExtrudeGeometry,
  Quaternion,
  Shape,
  Vector2,
  Vector3,
  type Group,
} from 'three'
import { createBedFabricTexture } from './canvasTextures'
import { playClickSound } from '../../utils/soundManager'

const plantLeafShape = new Shape()
plantLeafShape.moveTo(0, 0)
plantLeafShape.bezierCurveTo(-0.3, 0.22, -0.42, 0.82, 0, 1.12)
plantLeafShape.bezierCurveTo(0.4, 0.83, 0.28, 0.22, 0, 0)

const plantLeafGeometry = new ExtrudeGeometry(plantLeafShape, {
  depth: 0.025,
  bevelEnabled: true,
  bevelSegments: 2,
  bevelSize: 0.015,
  bevelThickness: 0.012,
  curveSegments: 12,
  steps: 1,
})

const trophyCupProfile = [
  new Vector2(0, 0),
  new Vector2(0.11, 0.02),
  new Vector2(0.2, 0.11),
  new Vector2(0.25, 0.26),
  new Vector2(0.3, 0.49),
  new Vector2(0.32, 0.57),
  new Vector2(0.35, 0.61),
  new Vector2(0.35, 0.66),
  new Vector2(0.32, 0.69),
  new Vector2(0.29, 0.65),
  new Vector2(0.29, 0.59),
  new Vector2(0.26, 0.45),
  new Vector2(0.22, 0.28),
  new Vector2(0.16, 0.15),
  new Vector2(0.1, 0.12),
  new Vector2(0, 0.12),
]

const plantLeaves: {
  id: string
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  color: string
}[] = [
  {
    id: 'left-leaf',
    position: [-0.015, 0.32, 0],
    rotation: [0.08, -0.25, 0.62],
    scale: [0.5, 0.45, 1],
    color: '#78a957',
  },
  {
    id: 'right-leaf',
    position: [0.015, 0.32, 0],
    rotation: [-0.06, 0.28, -0.56],
    scale: [0.51, 0.5, 1],
    color: '#86b960',
  },
  {
    id: 'back-leaf',
    position: [0, 0.32, -0.025],
    rotation: [0.12, 0.05, 0.04],
    scale: [0.43, 0.62, 1],
    color: '#9aca6c',
  },
  {
    id: 'front-left-leaf',
    position: [-0.025, 0.32, 0.035],
    rotation: [-0.12, -0.12, 0.42],
    scale: [0.48, 0.38, 1],
    color: '#91c56b',
  },
  {
    id: 'front-right-leaf',
    position: [0.025, 0.32, 0.04],
    rotation: [0.12, 0.16, -0.42],
    scale: [0.48, 0.41, 1],
    color: '#6f9f52',
  },
]

const succulentLeafShape = new Shape()
succulentLeafShape.moveTo(0, 0)
succulentLeafShape.bezierCurveTo(-0.13, 0.2, -0.19, 0.72, 0, 1)
succulentLeafShape.bezierCurveTo(0.19, 0.72, 0.13, 0.2, 0, 0)

const succulentLeafGeometry = new ExtrudeGeometry(succulentLeafShape, {
  depth: 0.055,
  bevelEnabled: true,
  bevelSegments: 2,
  bevelSize: 0.018,
  bevelThickness: 0.018,
  curveSegments: 10,
  steps: 1,
})

const succulentLeaves = Array.from({ length: 12 }, (_, index) => {
  const angle = (index / 12) * Math.PI * 2
  const isInnerLeaf = index % 3 === 0
  const spread = isInnerLeaf ? 0.34 : 0.66
  const direction = new Vector3(
    Math.sin(angle) * Math.sin(spread),
    Math.cos(spread),
    Math.cos(angle) * Math.sin(spread),
  )

  return {
    id: `succulent-leaf-${index}`,
    position: [
      Math.sin(angle) * 0.018,
      0.29,
      Math.cos(angle) * 0.018,
    ] as [number, number, number],
    quaternion: new Quaternion().setFromUnitVectors(
      new Vector3(0, 1, 0),
      direction,
    ),
    scale: [
      isInnerLeaf ? 0.82 : 0.92,
      isInnerLeaf ? 0.9 : 0.76,
      1,
    ] as [number, number, number],
    color: ['#587440', '#66864a', '#759650', '#82a65b'][index % 4],
  }
})

const succulentPebbles = Array.from({ length: 16 }, (_, index) => {
  const angle = (index / 16) * Math.PI * 2
  const radius = 0.11 + (index % 3) * 0.014
  const size = 0.012 + (index % 2) * 0.004

  return {
    id: `succulent-pebble-${index}`,
    position: [
      Math.cos(angle) * radius,
      0.29,
      Math.sin(angle) * radius,
    ] as [number, number, number],
    size,
    color: index % 2 === 0 ? '#aaa18d' : '#746d60',
  }
})

const shelfBooks = [
  { id: 'blue-book', x: -0.67, height: 0.25, color: '#49677d', lean: -0.04 },
  { id: 'copper-book', x: -0.56, height: 0.31, color: '#b77955', lean: 0.035 },
  { id: 'green-book', x: -0.45, height: 0.28, color: '#71885f', lean: -0.025 },
  { id: 'violet-book', x: -0.34, height: 0.24, color: '#75638e', lean: 0.05 },
]

export type WindowMood = 'night' | 'midnight-blue'

interface DecorativePropsProps {
  deskLampOn: boolean
  bedsideLampOn: boolean
  windowMood: WindowMood
  onToggleDeskLamp: () => void
  onToggleBedsideLamp: () => void
  onToggleWindowMood: () => void
}

function NightWindow({
  mood,
  onToggle,
}: {
  mood: WindowMood
  onToggle: () => void
}) {
  const isMidnightBlue = mood === 'midnight-blue'

  return (
    <group
      name="night-window"
      position={[3.55, 3.5, -3.95]}
      onClick={(event) => {
        event.stopPropagation()
        playClickSound()
        onToggle()
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default'
      }}
    >
      <mesh>
        <boxGeometry args={[2.8, 2.35, 0.22]} />
        <meshStandardMaterial color="#55483f" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0, 0.13]}>
        <boxGeometry args={[2.5, 2.05, 0.025]} />
        <meshStandardMaterial
          color={isMidnightBlue ? '#09172e' : '#10243a'}
          emissive={isMidnightBlue ? '#142d55' : '#183452'}
          emissiveIntensity={isMidnightBlue ? 0.68 : 0.48}
          roughness={0.32}
        />
      </mesh>
      {[
        [-1, -0.56, 0.62, 0.42],
        [-0.65, -0.63, 0.48, 0.34],
        [-0.25, -0.5, 0.72, 0.42],
        [0.25, -0.66, 0.42, 0.38],
        [0.65, -0.53, 0.68, 0.44],
        [1, -0.62, 0.5, 0.34],
      ].map(([x, y, height, width], index) => (
        <group key={index}>
          <mesh position={[x, y, 0.16]}>
            <boxGeometry args={[width, height, 0.035]} />
            <meshStandardMaterial
              color={
                isMidnightBlue
                  ? index % 2 === 0
                    ? '#14253f'
                    : '#1c2d4a'
                  : index % 2 === 0
                    ? '#1b2d42'
                    : '#26384b'
              }
              emissive={isMidnightBlue ? '#1c3e70' : '#274b70'}
              emissiveIntensity={isMidnightBlue ? 0.36 : 0.28}
            />
          </mesh>
          {index % 2 === 0 && (
            <mesh position={[x, y + height * 0.12, 0.184]}>
              <boxGeometry args={[width * 0.48, 0.025, 0.012]} />
              <meshStandardMaterial
                color="#f0c878"
                emissive="#ffb347"
                emissiveIntensity={0.42}
              />
            </mesh>
          )}
        </group>
      ))}
      <mesh position={[0, 0, 0.17]}>
        <boxGeometry args={[0.045, 2.02, 0.04]} />
        <meshStandardMaterial color="#596273" metalness={0.38} />
      </mesh>
      <mesh position={[0, 0, 0.17]}>
        <boxGeometry args={[2.48, 0.045, 0.04]} />
        <meshStandardMaterial color="#596273" metalness={0.38} />
      </mesh>
      {[
        [-1.02, 0.72],
        [-0.62, 0.45],
        [-0.18, 0.78],
        [0.26, 0.58],
        [0.72, 0.76],
        [1.04, 0.34],
        [-0.82, 0.12],
        [0.48, 0.2],
      ].map(([x, y], index) => (
        <mesh key={index} position={[x, y, 0.19]}>
          <sphereGeometry args={[index % 3 === 0 ? 0.022 : 0.014, 6, 6]} />
          <meshStandardMaterial
            color="#dbeafe"
            emissive="#a9c5eb"
            emissiveIntensity={0.65}
          />
        </mesh>
      ))}
      <mesh position={[0.85, 0.53, 0.17]}>
        <sphereGeometry args={[0.17, 12, 8]} />
        <meshStandardMaterial
          color="#dce8f7"
          emissive="#a9c5eb"
          emissiveIntensity={1.2}
        />
      </mesh>
      {[-1.32, 1.32].map((x) => (
        <mesh key={x} position={[x, 0, 0.18]}>
          <boxGeometry args={[0.32, 2.45, 0.24]} />
          <meshStandardMaterial color="#51404a" roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, -1.15, 0.16]}>
        <boxGeometry args={[3.05, 0.12, 0.48]} />
        <meshStandardMaterial color="#76614d" roughness={0.72} />
      </mesh>
      <pointLight
        color="#9bbff0"
        intensity={1.3}
        distance={5.5}
        decay={2}
        position={[0, -0.4, 0.72]}
      />
    </group>
  )
}

function MechanicalKeyboard() {
  return (
    <group name="mechanical-keyboard">
      <mesh position={[0, 1.245, 0.72]}>
        <boxGeometry args={[1.32, 0.075, 0.46]} />
        <meshStandardMaterial color="#202736" roughness={0.58} />
      </mesh>
      <mesh position={[0, 1.215, 0.96]}>
        <boxGeometry args={[1.13, 0.014, 0.018]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={0.65}
        />
      </mesh>
      {Array.from({ length: 30 }, (_, index) => {
        const column = index % 10
        const row = Math.floor(index / 10)
        const accentKey = (row === 0 && column < 3) || (row === 2 && column > 7)

        return (
          <mesh
            key={index}
            position={[-0.55 + column * 0.12, 1.3, 0.57 + row * 0.12]}
          >
            <boxGeometry args={[0.078, 0.035, 0.082]} />
            <meshStandardMaterial
              color={accentKey ? '#24506a' : '#41495a'}
              emissive={accentKey ? '#38bdf8' : '#7384a3'}
              emissiveIntensity={accentKey ? 0.32 : 0.05}
              roughness={0.48}
            />
          </mesh>
        )
      })}
    </group>
  )
}

function FloorRug() {
  return (
    <group name="workstation-rug" position={[0, 0, -1.05]}>
      <mesh position={[0, -0.015, 0]}>
        <boxGeometry args={[5.9, 0.035, 5.2]} />
        <meshStandardMaterial color="#252b3a" roughness={1} />
      </mesh>
      <mesh position={[0, 0.006, 0]}>
        <boxGeometry args={[5.68, 0.012, 4.98]} />
        <meshStandardMaterial color="#2b3242" roughness={1} />
      </mesh>
      {[-2.38, 2.38].map((z) => (
        <mesh key={z} position={[0, 0.016, z]}>
          <boxGeometry args={[5.78, 0.012, 0.018]} />
          <meshStandardMaterial color="#718096" roughness={0.9} />
        </mesh>
      ))}
      {[-2.68, 2.68].map((x) => (
        <mesh key={x} position={[x, 0.016, 0]}>
          <boxGeometry args={[0.018, 0.012, 4.76]} />
          <meshStandardMaterial color="#718096" roughness={0.9} />
        </mesh>
      ))}
      {[-1.45, -0.72, 0, 0.72, 1.45].map((z) => (
        <mesh key={z} position={[0, 0.017, z]}>
          <boxGeometry args={[4.8, 0.008, 0.012]} />
          <meshStandardMaterial color="#3a4355" roughness={0.95} />
        </mesh>
      ))}
    </group>
  )
}

function SingleBed() {
  const fabricTexture = useMemo(() => createBedFabricTexture(), [])

  useEffect(() => () => fabricTexture.dispose(), [fabricTexture])

  return (
    <group name="single-bed" position={[4.45, 0, -1.8]}>
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[2.42, 0.28, 4.02]} />
        <meshStandardMaterial color="#51483f" roughness={0.82} />
      </mesh>
      {[-1, 1].flatMap((x) =>
        [-1, 1].map((z) => (
          <mesh key={`${x}-${z}`} position={[x * 1.02, 0.08, z * 1.78]}>
            <boxGeometry args={[0.12, 0.16, 0.12]} />
            <meshStandardMaterial color="#403a35" roughness={0.8} />
          </mesh>
        )),
      )}
      <mesh position={[0, 0.51, 0]}>
        <boxGeometry args={[2.28, 0.4, 3.84]} />
        <meshStandardMaterial
          map={fabricTexture}
          color="#d5d9de"
          roughness={0.96}
        />
      </mesh>
      <mesh position={[0, 0.91, -1.91]}>
        <boxGeometry args={[2.48, 1.58, 0.17]} />
        <meshStandardMaterial color="#59483d" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.98, -1.8]}>
        <boxGeometry args={[2.18, 1.18, 0.06]} />
        <meshStandardMaterial color="#344158" roughness={0.94} />
      </mesh>
      <mesh position={[0, 0.84, -1.38]}>
        <boxGeometry args={[1.15, 0.2, 0.54]} />
        <meshStandardMaterial color="#c7c1b6" roughness={0.96} />
      </mesh>
      <mesh position={[0, 0.82, 0.43]}>
        <boxGeometry args={[2.14, 0.2, 2.7]} />
        <meshStandardMaterial
          map={fabricTexture}
          color="#cad2df"
          roughness={0.98}
        />
      </mesh>
      {[-0.55, 0, 0.55].map((z) => (
        <mesh key={z} position={[0, 0.925, z]}>
          <boxGeometry args={[1.93, 0.012, 0.018]} />
          <meshStandardMaterial color="#78869a" roughness={0.95} />
        </mesh>
      ))}
      <mesh position={[0, 0.96, 1.55]}>
        <boxGeometry args={[2.12, 0.09, 0.42]} />
        <meshStandardMaterial color="#66758c" roughness={0.96} />
      </mesh>
      <mesh position={[0, 1.01, 1.34]}>
        <boxGeometry args={[2.04, 0.018, 0.025]} />
        <meshStandardMaterial color="#9b876f" roughness={0.9} />
      </mesh>
    </group>
  )
}

function Nightstand({
  lampOn,
  onToggleLamp,
}: {
  lampOn: boolean
  onToggleLamp: () => void
}) {
  return (
    <group name="nightstand" position={[2.72, 0, -3.04]}>
      <mesh position={[0, 0.34, 0]}>
        <boxGeometry args={[0.72, 0.58, 0.68]} />
        <meshStandardMaterial color="#5a493e" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.66, 0]}>
        <boxGeometry args={[0.82, 0.08, 0.76]} />
        <meshStandardMaterial color="#775b45" roughness={0.74} />
      </mesh>
      <mesh position={[0, 0.39, 0.35]}>
        <boxGeometry args={[0.56, 0.2, 0.025]} />
        <meshStandardMaterial color="#6e5847" roughness={0.76} />
      </mesh>
      <mesh position={[0, 0.4, 0.37]}>
        <sphereGeometry args={[0.035, 8, 6]} />
        <meshStandardMaterial color="#d0aa72" metalness={0.55} roughness={0.35} />
      </mesh>
      <group
        name="bedside-lamp"
        onClick={(event) => {
          event.stopPropagation()
          playClickSound()
          onToggleLamp()
        }}
        onPointerOver={(event) => {
          event.stopPropagation()
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'default'
        }}
      >
        <mesh position={[-0.17, 0.74, -0.08]}>
          <cylinderGeometry args={[0.16, 0.18, 0.055, 10]} />
          <meshStandardMaterial color="#9b7955" metalness={0.28} roughness={0.5} />
        </mesh>
        <mesh position={[-0.17, 0.96, -0.08]}>
          <cylinderGeometry args={[0.035, 0.045, 0.4, 10]} />
          <meshStandardMaterial color="#9b7955" metalness={0.22} roughness={0.58} />
        </mesh>
        <mesh position={[-0.17, 1.16, -0.08]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.19, 0.018, 6, 16]} />
          <meshStandardMaterial color="#d6c6a5" roughness={0.88} />
        </mesh>
        <mesh position={[-0.17, 1.17, -0.08]}>
          <sphereGeometry args={[0.23, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#ffcf83"
            emissiveIntensity={lampOn ? 0.12 : 0}
            roughness={0.62}
          />
        </mesh>
        <mesh position={[-0.17, 1.13, -0.08]}>
          <sphereGeometry args={[0.06, 10, 8]} />
          <meshStandardMaterial
            color="#ffe0a2"
            emissive="#ffb347"
            emissiveIntensity={lampOn ? 1.2 : 0.04}
          />
        </mesh>
        <pointLight
          color="#ffbf70"
          intensity={lampOn ? 2.8 : 0}
          distance={3.8}
          decay={2}
          position={[-0.17, 1.18, -0.08]}
        />
      </group>
      <group position={[0.2, 0.73, 0.04]} rotation={[0, 0, -0.08]}>
        <mesh position={[0, 0.055, 0]}>
          <boxGeometry args={[0.25, 0.1, 0.34]} />
          <meshStandardMaterial color="#5d7180" roughness={0.9} />
        </mesh>
        <mesh position={[0.015, 0.14, -0.025]}>
          <boxGeometry args={[0.25, 0.08, 0.34]} />
          <meshStandardMaterial color="#a66f53" roughness={0.88} />
        </mesh>
      </group>
    </group>
  )
}

function TrophyOrbit() {
  const orbitRef = useRef<Group>(null)

  useFrame((_, delta) => {
    if (orbitRef.current) orbitRef.current.rotation.y += delta * 0.38
  })

  return (
    <group ref={orbitRef} position={[0, 0.82, 0]}>
      {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angle) => (
        <group
          key={angle}
          position={[Math.cos(angle) * 0.62, 0, Math.sin(angle) * 0.62]}
        >
          <mesh>
            <sphereGeometry args={[0.055, 10, 8]} />
            <meshBasicMaterial color="#fff2ad" toneMapped={false} />
          </mesh>
          <pointLight
            color="#ffdf72"
            intensity={0.24}
            distance={0.65}
            decay={2}
          />
        </group>
      ))}
    </group>
  )
}

function WardrobeTrophy() {
  return (
    <group
      name="wardrobe-trophy"
      position={[0, 3.35, 0.2]}
      scale={[0.55, 0.55, 0.55]}
    >
      <mesh position={[0, 0.09, 0]}>
        <boxGeometry args={[0.78, 0.18, 0.5]} />
        <meshStandardMaterial color="#272b43" roughness={0.3} metalness={0.38} />
      </mesh>
      <mesh position={[0, 0.21, 0]}>
        <boxGeometry args={[0.56, 0.1, 0.4]} />
        <meshStandardMaterial color="#393c57" roughness={0.32} metalness={0.34} />
      </mesh>
      <mesh position={[0, 0.09, 0.254]}>
        <boxGeometry args={[0.36, 0.07, 0.012]} />
        <meshPhysicalMaterial
          color="#ffdc4f"
          metalness={0.38}
          roughness={0.16}
          clearcoat={0.8}
          clearcoatRoughness={0.08}
          emissive="#9a7615"
          emissiveIntensity={0.16}
        />
      </mesh>
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.11, 0.17, 0.18, 16]} />
        <meshPhysicalMaterial
          color="#f7d64e"
          metalness={0.36}
          roughness={0.15}
          clearcoat={0.8}
          clearcoatRoughness={0.08}
          emissive="#9a7615"
          emissiveIntensity={0.15}
        />
      </mesh>
      <mesh position={[0, 0.43, 0]}>
        <latheGeometry args={[trophyCupProfile, 32]} />
        <meshPhysicalMaterial
          color="#ffe66b"
          metalness={0.32}
          roughness={0.12}
          clearcoat={0.9}
          clearcoatRoughness={0.06}
          emissive="#a77c0d"
          emissiveIntensity={0.18}
        />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.31, 0.92, 0]}
          scale={[1, 0.92, 0.72]}
        >
          <torusGeometry args={[0.17, 0.04, 8, 24]} />
          <meshPhysicalMaterial
            color="#f8d94e"
            metalness={0.36}
            roughness={0.14}
            clearcoat={0.85}
            clearcoatRoughness={0.07}
            emissive="#a77c0d"
            emissiveIntensity={0.15}
          />
        </mesh>
      ))}
      <Sparkles
        position={[0, 0.98, 0.22]}
        scale={[0.85, 0.9, 0.38]}
        count={6}
        size={2.2}
        speed={0.28}
        opacity={0.72}
        color="#fff2b0"
      />
      <TrophyOrbit />
      <pointLight
        position={[0, 1.85, 0.16]}
        color="#fff0b5"
        intensity={0.62}
        distance={2.4}
        decay={2}
      />
      <pointLight
        position={[0, 1.05, 0.36]}
        color="#f4d45c"
        intensity={0.32}
        distance={1.9}
        decay={2}
      />
    </group>
  )
}

function Wardrobe() {
  return (
    <group
      name="minimal-wardrobe"
      position={[6.55, 0, -3.35]}
      scale={[1.12, 1.2, 1.1]}
    >
      <mesh position={[0, 1.63, 0]}>
        <boxGeometry args={[1.48, 3.26, 0.9]} />
        <meshStandardMaterial color="#51483f" roughness={0.82} />
      </mesh>
      <mesh position={[0, 1.67, 0.47]}>
        <boxGeometry args={[1.34, 2.94, 0.045]} />
        <meshStandardMaterial color="#6b594b" roughness={0.8} />
      </mesh>
      {[-0.34, 0.34].map((x, index) => (
        <group key={x}>
          <mesh position={[x, 1.67, 0.5]}>
            <boxGeometry args={[0.58, 2.68, 0.025]} />
            <meshStandardMaterial
              color={index === 0 ? '#756354' : '#705d4e'}
              roughness={0.84}
            />
          </mesh>
          <mesh position={[x, 1.67, 0.518]}>
            <boxGeometry args={[0.48, 2.5, 0.012]} />
            <meshStandardMaterial color="#665547" roughness={0.88} />
          </mesh>
          <mesh position={[x + (index === 0 ? 0.2 : -0.2), 1.62, 0.54]}>
            <sphereGeometry args={[0.035, 8, 6]} />
            <meshStandardMaterial color="#d0aa72" metalness={0.6} roughness={0.3} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 3.29, 0]}>
        <boxGeometry args={[1.62, 0.12, 1.02]} />
        <meshStandardMaterial color="#80664c" roughness={0.72} />
      </mesh>
      <WardrobeTrophy />
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[1.55, 0.22, 0.98]} />
        <meshStandardMaterial color="#403a35" roughness={0.82} />
      </mesh>
    </group>
  )
}

function BeanBag() {
  return (
    <group
      name="bean-bag"
      position={[1.7, 0, -0.15]}
      rotation={[0, -0.16, 0]}
      scale={[1.2, 0.75, 1.15]}
    >
      <mesh position={[0, 0.48, 0]} scale={[0.68, 0.6, 0.76]}>
        <sphereGeometry args={[1, 14, 10]} />
        <meshStandardMaterial color="#59677a" roughness={0.98} />
      </mesh>
      <mesh position={[0, 0.79, -0.1]} scale={[0.44, 0.28, 0.48]}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshStandardMaterial color="#78869a" roughness={0.98} />
      </mesh>
      <mesh position={[0, 0.38, 0.51]} rotation={[0.18, 0, 0]}>
        <boxGeometry args={[0.42, 0.035, 0.025]} />
        <meshStandardMaterial color="#c29a6c" roughness={0.9} />
      </mesh>
    </group>
  )
}

function getWibTime() {
  const wibTime = new Date(Date.now() + 7 * 60 * 60 * 1000)
  return {
    hours: wibTime.getUTCHours(),
    minutes: wibTime.getUTCMinutes(),
    seconds: wibTime.getUTCSeconds(),
  }
}

function BedsideClock() {
  const [time, setTime] = useState(getWibTime)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const timer = window.setInterval(() => setTime(getWibTime()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const secondAngle = (time.seconds / 60) * Math.PI * 2
  const minuteAngle =
    ((time.minutes + time.seconds / 60) / 60) * Math.PI * 2
  const hourAngle =
    (((time.hours % 12) + time.minutes / 60 + time.seconds / 3600) / 12) *
    Math.PI *
    2

  return (
    <group
      name="bedside-wall-clock"
      position={[5.65, 4.12, -3.84]}
      onPointerOver={() => {
        setIsHovered(true)
        document.body.style.cursor = 'default'
      }}
      onPointerOut={() => setIsHovered(false)}
    >
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.39, 0.39, 0.12, 32]} />
        <meshStandardMaterial color="#765b43" roughness={0.72} />
      </mesh>
      <mesh position={[0, 0, 0.075]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.33, 0.33, 0.035, 32]} />
        <meshStandardMaterial color="#e2d6bd" roughness={0.88} />
      </mesh>
      {Array.from({ length: 12 }, (_, index) => {
        const angle = (index * Math.PI * 2) / 12

        return (
          <mesh
            key={index}
            position={[
              Math.sin(angle) * 0.255,
              Math.cos(angle) * 0.255,
              0.1,
            ]}
          >
            <boxGeometry args={[0.025, 0.055, 0.012]} />
            <meshStandardMaterial color="#66533f" roughness={0.8} />
          </mesh>
        )
      })}
      <group position={[0, 0, 0.115]} rotation={[0, 0, -hourAngle]}>
        <mesh position={[0, 0.085, 0]}>
          <boxGeometry args={[0.025, 0.17, 0.014]} />
          <meshStandardMaterial color="#3e4650" roughness={0.65} />
        </mesh>
      </group>
      <group position={[0, 0, 0.128]} rotation={[0, 0, -minuteAngle]}>
        <mesh position={[0, 0.11, 0]}>
          <boxGeometry args={[0.022, 0.22, 0.014]} />
          <meshStandardMaterial color="#3e4650" roughness={0.65} />
        </mesh>
      </group>
      <group position={[0, 0, 0.14]} rotation={[0, 0, -secondAngle]}>
        <mesh position={[0, 0.125, 0]}>
          <boxGeometry args={[0.01, 0.25, 0.01]} />
          <meshStandardMaterial color="#b65343" roughness={0.65} />
        </mesh>
      </group>
      <mesh position={[0, 0, 0.16]}>
        <sphereGeometry args={[0.035, 10, 8]} />
        <meshStandardMaterial color="#c28d54" metalness={0.35} roughness={0.5} />
      </mesh>
      {isHovered && (
        <Html
          center
          position={[0, 0.52, 0.16]}
          style={{ pointerEvents: 'none' }}
        >
          <div className="whitespace-nowrap rounded-lg border border-white/10 bg-slate-950/90 px-2.5 py-1.5 text-xs font-medium text-slate-100 shadow-lg backdrop-blur-md">
            Yogyakarta · GMT+7
          </div>
        </Html>
      )}
    </group>
  )
}

function WallShelf() {
  return (
    <group name="floating-shelf" position={[-3.45, 2.45, -3.72]}>
      <mesh>
        <boxGeometry args={[1.95, 0.12, 0.46]} />
        <meshStandardMaterial color="#594538" roughness={0.78} />
      </mesh>
      {[-0.7, 0.7].map((x) => (
        <mesh key={x} position={[x, -0.12, -0.15]}>
          <boxGeometry args={[0.08, 0.2, 0.08]} />
          <meshStandardMaterial color="#40372f" roughness={0.82} />
        </mesh>
      ))}
      {shelfBooks.map(({ id, x, height, color, lean }) => (
        <group
          key={id}
          position={[x, 0.06, -0.04]}
          rotation={[0, 0, lean]}
          scale={1.25}
        >
          <mesh position={[0, height / 2, 0]}>
            <boxGeometry args={[0.085, height, 0.18]} />
            <meshStandardMaterial color={color} roughness={0.74} />
          </mesh>
          <mesh position={[0.045, height / 2, 0]}>
            <boxGeometry args={[0.006, height - 0.018, 0.16]} />
            <meshStandardMaterial color="#d8cdb5" roughness={0.92} />
          </mesh>
          <mesh position={[0, height * 0.72, 0.092]}>
            <boxGeometry args={[0.052, 0.032, 0.004]} />
            <meshStandardMaterial color="#d8c69a" roughness={0.78} />
          </mesh>
          {[0.08, 0.13].map((y) => (
            <mesh key={y} position={[0, y, 0.093]}>
              <boxGeometry args={[0.064, 0.006, 0.004]} />
              <meshStandardMaterial color="#e1bd70" roughness={0.58} />
            </mesh>
          ))}
        </group>
      ))}
      <group position={[0.42, 0.08, 0.14]} rotation={[0, 0, -0.2]}>
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[0.28, 0.075, 0.34]} />
          <meshStandardMaterial color="#a66f53" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.082, 0]}>
          <boxGeometry args={[0.24, 0.012, 0.3]} />
          <meshStandardMaterial color="#e1d6c2" roughness={0.92} />
        </mesh>
      </group>
      <group position={[0.75, 0.08, -0.04]} scale={0.65}>
        <mesh position={[0, 0.14, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.145, 0.28, 20]} />
          <meshStandardMaterial color="#999b96" roughness={0.92} />
        </mesh>
        <mesh
          position={[0, 0.28, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[0.17, 0.014, 8, 20]} />
          <meshStandardMaterial color="#b4b5ae" roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.285, 0]}>
          <cylinderGeometry args={[0.156, 0.156, 0.018, 16]} />
          <meshStandardMaterial color="#392f26" roughness={1} />
        </mesh>
        {succulentPebbles.map(({ id, position, size, color }) => (
          <mesh
            key={id}
            position={position}
            scale={[1, 0.65, 1]}
          >
            <dodecahedronGeometry args={[size, 0]} />
            <meshStandardMaterial color={color} roughness={0.98} />
          </mesh>
        ))}
        {succulentLeaves.map(
          ({ id, position, quaternion, scale, color }) => (
            <group
              key={id}
              position={position}
              quaternion={quaternion}
              scale={scale}
            >
              <mesh
                geometry={succulentLeafGeometry}
                position={[0, 0, 0.025]}
                castShadow
              >
                <meshStandardMaterial
                  color={color}
                  roughness={0.72}
                  metalness={0.01}
                  side={2}
                />
              </mesh>
            </group>
          ),
        )}
      </group>
    </group>
  )
}

function WallPrints() {
  const prints = [
    { x: -4.32, accent: '#38bdf8', bars: [0.36, 0.25, 0.42] },
    { x: -3.28, accent: '#fbbf77', bars: [0.3, 0.4, 0.22] },
  ]

  return (
    <group name="wall-prints">
      {prints.map(({ x, accent, bars }, index) => (
        <group key={x} position={[x, 3.65, -3.82]}>
          <mesh>
            <boxGeometry args={[0.76, 0.92, 0.1]} />
            <meshStandardMaterial color="#594538" roughness={0.78} />
          </mesh>
          <mesh position={[0, 0, 0.06]}>
            <boxGeometry args={[0.64, 0.8, 0.025]} />
            <meshStandardMaterial color="#172334" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.27, 0.078]}>
            <boxGeometry args={[0.48, 0.055, 0.012]} />
            <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.25} />
          </mesh>
          {bars.map((width, line) => (
            <mesh key={line} position={[-0.16 + width / 2, 0.08 - line * 0.13, 0.08]}>
              <boxGeometry args={[width, 0.025, 0.012]} />
              <meshStandardMaterial
                color={line === index ? '#b7c8d8' : accent}
                emissive={accent}
                emissiveIntensity={0.18}
              />
            </mesh>
          ))}
          <mesh position={[0.17, -0.28, 0.08]}>
            <circleGeometry args={[0.075, 16]} />
            <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function CoffeeCup() {
  const [toastVisible, setToastVisible] = useState(false)
  const toastTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    },
    [],
  )

  return (
    <group
      name="coffee-cup"
      position={[-1.45, 1.18, -2.02]}
      onClick={(event) => {
        event.stopPropagation()
        playClickSound()
        setToastVisible(true)
        if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
        toastTimer.current = window.setTimeout(() => {
          setToastVisible(false)
          toastTimer.current = null
        }, 2500)
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default'
      }}
    >
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.19, 0.15, 0.36, 12]} />
        <meshStandardMaterial color="#ddd3c4" roughness={0.36} />
      </mesh>
      <mesh position={[0.19, 0.2, 0]}>
        <torusGeometry args={[0.12, 0.035, 8, 16]} />
        <meshStandardMaterial color="#c7b9a6" roughness={0.48} />
      </mesh>
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.165, 0.165, 0.018, 12]} />
        <meshStandardMaterial color="#342d2a" roughness={0.28} />
      </mesh>
      {toastVisible && (
        <Html
          fullscreen
          style={{ pointerEvents: 'none' }}
          zIndexRange={[100, 0]}
        >
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-24 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-amber-200/20 bg-slate-950/90 px-4 py-2.5 text-sm font-medium text-amber-100 shadow-xl shadow-black/30 backdrop-blur-md"
          >
            Fuelled by coffee &amp; late-night commits ☕
          </div>
        </Html>
      )}
    </group>
  )
}

export function DecorativeProps({
  deskLampOn,
  bedsideLampOn,
  windowMood,
  onToggleDeskLamp,
  onToggleBedsideLamp,
  onToggleWindowMood,
}: DecorativePropsProps) {
  return (
    <group name="room-decor">
      <NightWindow mood={windowMood} onToggle={onToggleWindowMood} />
      <FloorRug />
      <WallShelf />
      <WallPrints />
      <BedsideClock />
      <group
        name="bedroom-zone"
        position={[2.25, 0, 0]}
        scale={[0.8, 0.8, 0.8]}
      >
        <SingleBed />
        <Nightstand
          lampOn={bedsideLampOn}
          onToggleLamp={onToggleBedsideLamp}
        />
        <Wardrobe />
        <BeanBag />
      </group>
      <group name="desk" position={[0, 0, -2.75]}>
        <mesh position={[0, 1.08, 0.55]}>
          <boxGeometry args={[4.65, 0.18, 2.05]} />
          <meshStandardMaterial color="#594538" roughness={0.78} />
        </mesh>
        {[-2.08, 2.08].flatMap((x) =>
          [-0.12, 1.22].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, 0.53, z]}>
              <boxGeometry args={[0.13, 1.08, 0.13]} />
              <meshStandardMaterial color="#40372f" roughness={0.82} />
            </mesh>
          )),
        )}
        <mesh name="deskmat" position={[0, 1.19, 0.76]}>
          <boxGeometry args={[3.7, 0.035, 1.42]} />
          <meshStandardMaterial color="#151d2b" roughness={0.94} />
        </mesh>
        <mesh
          name="desk-led-strip"
          position={[0, 1.2, -0.42]}
        >
          <boxGeometry args={[3.7, 0.025, 0.055]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={1.4}
            roughness={0.35}
          />
        </mesh>
        <MechanicalKeyboard />
        <group name="mouse" position={[1.15, 1.25, 0.72]}>
          <mesh scale={[1, 0.5, 1.25]}>
            <sphereGeometry args={[0.16, 12, 8]} />
            <meshStandardMaterial
              color="#303747"
              emissive="#60a5fa"
              emissiveIntensity={0.16}
              roughness={0.43}
            />
          </mesh>
          <mesh position={[0, 0.065, -0.025]}>
            <boxGeometry args={[0.012, 0.015, 0.07]} />
            <meshStandardMaterial color="#93c5fd" emissive="#60a5fa" emissiveIntensity={0.5} />
          </mesh>
        </group>
      </group>

      <group name="tilted-chair" position={[0.1, 0, -0.1]}>
        <mesh position={[0, 0.64, 0]}>
          <boxGeometry args={[1.15, 0.16, 1.02]} />
          <meshStandardMaterial color="#48515f" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.74, 0]} scale={[0.55, 0.09, 0.43]}>
          <sphereGeometry args={[1, 12, 8]} />
          <meshStandardMaterial
            color="#596474"
            roughness={0.94}
            flatShading
          />
        </mesh>
        <mesh position={[0, 1.17, 0.43]} rotation={[-0.13, 0, 0]}>
          <boxGeometry args={[1.1, 1.05, 0.16]} />
          <meshStandardMaterial color="#3a4452" roughness={0.88} />
        </mesh>
        <mesh position={[0, 1.17, 0.53]} rotation={[-0.13, 0, 0]}>
          <boxGeometry args={[0.86, 0.78, 0.08]} />
          <meshStandardMaterial color="#596474" roughness={0.94} />
        </mesh>
        {[-0.66, 0.66].map((x) => (
          <group key={x}>
            <mesh position={[x, 0.82, 0.04]}>
              <boxGeometry args={[0.08, 0.32, 0.1]} />
              <meshStandardMaterial color="#505a68" metalness={0.35} />
            </mesh>
            <mesh position={[x, 0.99, 0.04]}>
              <boxGeometry args={[0.22, 0.08, 0.56]} />
              <meshStandardMaterial color="#48515f" roughness={0.88} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.29, 0]}>
          <cylinderGeometry args={[0.09, 0.12, 0.58, 8]} />
          <meshStandardMaterial color="#657080" metalness={0.55} />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <cylinderGeometry args={[0.18, 0.2, 0.12, 8]} />
          <meshStandardMaterial color="#505a68" metalness={0.5} />
        </mesh>
        {Array.from({ length: 5 }, (_, index) => {
          const angle = (index * Math.PI * 2) / 5

          return (
            <group key={index}>
              <mesh
                position={[
                  Math.cos(angle) * 0.3,
                  0.08,
                  Math.sin(angle) * 0.3,
                ]}
                rotation={[0, -angle, 0]}
              >
                <boxGeometry args={[0.62, 0.07, 0.11]} />
                <meshStandardMaterial color="#505a68" metalness={0.5} />
              </mesh>
              <mesh
                position={[
                  Math.cos(angle) * 0.64,
                  0.07,
                  Math.sin(angle) * 0.64,
                ]}
                scale={[1, 0.58, 1.2]}
              >
                <sphereGeometry args={[0.09, 8, 6]} />
                <meshStandardMaterial color="#343b46" roughness={0.62} />
              </mesh>
            </group>
          )
        })}
      </group>

      <group
        name="desk-lamp"
        position={[1.95, 1.18, -2.8]}
        onClick={(event) => {
          event.stopPropagation()
          playClickSound()
          onToggleDeskLamp()
        }}
        onPointerOver={(event) => {
          event.stopPropagation()
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'default'
        }}
      >
        <mesh position={[0, 0.045, 0]}>
          <cylinderGeometry args={[0.24, 0.28, 0.09, 16]} />
          <meshStandardMaterial
            color="#1f2937"
            metalness={0.55}
            roughness={0.36}
          />
        </mesh>
        <mesh position={[0, 0.115, 0]}>
          <cylinderGeometry args={[0.075, 0.09, 0.07, 12]} />
          <meshStandardMaterial
            color="#334155"
            metalness={0.58}
            roughness={0.34}
          />
        </mesh>
        <mesh position={[0, 0.17, 0]}>
          <sphereGeometry args={[0.065, 12, 8]} />
          <meshStandardMaterial
            color="#1f2937"
            metalness={0.56}
            roughness={0.3}
          />
        </mesh>
        {[-0.045, 0.045].map((z) => (
          <mesh
            key={`lower-arm-${z}`}
            position={[0.135, 0.46, z]}
            rotation={[0, 0, -0.435]}
          >
            <cylinderGeometry args={[0.02, 0.02, 0.64, 10]} />
            <meshStandardMaterial
              color="#334155"
              metalness={0.62}
              roughness={0.32}
            />
          </mesh>
        ))}
        <mesh position={[0.27, 0.75, 0]}>
          <sphereGeometry args={[0.075, 12, 8]} />
          <meshStandardMaterial
            color="#1f2937"
            metalness={0.56}
            roughness={0.3}
          />
        </mesh>
        {[-0.045, 0.045].map((z) => (
          <mesh
            key={`upper-arm-${z}`}
            position={[0.075, 0.975, z]}
            rotation={[0, 0, 0.715]}
          >
            <cylinderGeometry args={[0.018, 0.018, 0.6, 10]} />
            <meshStandardMaterial
              color="#334155"
              metalness={0.62}
              roughness={0.32}
            />
          </mesh>
        ))}
        <group position={[-0.12, 1.2, 0.02]} rotation={[-0.2, 0, -0.9]}>
          <mesh position={[0, -0.22, 0]}>
            <sphereGeometry
              args={[0.27, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]}
            />
            <meshStandardMaterial
              color="#1f2937"
              metalness={0.48}
              roughness={0.3}
              side={2}
            />
          </mesh>
          <mesh position={[0, 0.045, 0]}>
            <cylinderGeometry args={[0.065, 0.085, 0.12, 12]} />
            <meshStandardMaterial
              color="#1f2937"
              metalness={0.48}
              roughness={0.32}
            />
          </mesh>
          <mesh
            position={[0, -0.22, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <torusGeometry args={[0.22, 0.012, 8, 20]} />
            <meshStandardMaterial
              color="#d3b575"
              metalness={0.35}
              roughness={0.45}
            />
          </mesh>
          <mesh
            position={[0, -0.22, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <circleGeometry args={[0.21, 24]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#ffb347"
              emissiveIntensity={deskLampOn ? 0.68 : 0}
              side={2}
              roughness={0.45}
            />
          </mesh>
          <mesh position={[0, -0.19, 0.02]}>
            <sphereGeometry args={[0.055, 12, 8]} />
            <meshStandardMaterial
              color="#ffe7a3"
              emissive="#ffb347"
              emissiveIntensity={deskLampOn ? 2.2 : 0.04}
            />
          </mesh>
        </group>
      </group>

      <CoffeeCup />

      <group name="low-poly-plant" position={[-1.95, 1.17, -2.85]}>
        <mesh position={[0, 0.17, 0]}>
          <cylinderGeometry args={[0.22, 0.155, 0.34, 24]} />
          <meshStandardMaterial
            color="#c98732"
            roughness={0.68}
            metalness={0.025}
          />
        </mesh>
        <mesh
          position={[0, 0.33, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[0.207, 0.022, 8, 24]} />
          <meshStandardMaterial color="#e1a343" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.342, 0]}>
          <cylinderGeometry args={[0.19, 0.19, 0.025, 20]} />
          <meshStandardMaterial color="#332d26" roughness={1} />
        </mesh>
        {plantLeaves.map(({ id, position, rotation, scale, color }) => (
          <group key={id} position={position} rotation={rotation} scale={scale}>
            <mesh
              geometry={plantLeafGeometry}
              position={[0, 0, 0.035]}
              castShadow
            >
              <meshStandardMaterial
                color={color}
                roughness={0.62}
                metalness={0.015}
                side={2}
              />
            </mesh>
            <mesh position={[0, 0.53, 0.075]}>
              <cylinderGeometry args={[0.003, 0.009, 1.02, 5]} />
              <meshStandardMaterial
                color="#c2df91"
                roughness={0.58}
                transparent
                opacity={0.72}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}
