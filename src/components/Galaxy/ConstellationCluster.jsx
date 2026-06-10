import { useMemo, useRef, useState } from 'react'
import { extend, useFrame, useThree } from '@react-three/fiber'
import { Billboard, Line, Text, shaderMaterial } from '@react-three/drei'
import * as THREE from 'three'

const StarGlowMaterial = shaderMaterial(
  {
    uTime: 0,
    uColor: new THREE.Color('#ffffff'),
    uHover: 0,
    uNew: 0,
  },
  `
    varying vec2 vUv;

    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  `
    uniform float uTime;
    uniform vec3 uColor;
    uniform float uHover;
    uniform float uNew;

    varying vec2 vUv;

    void main() {
      vec2 p = vUv - 0.5;
      float dist = length(p);

      float pulse = sin(uTime * 1.4) * 0.5 + 0.5;
      float hoverBoost = mix(0.0, 0.22, uHover);
      float newBoost = mix(0.0, 0.35, uNew);

      float core = smoothstep(0.16 + hoverBoost * 0.05, 0.0, dist);
      float halo = smoothstep(0.52 + hoverBoost * 0.10 + newBoost * 0.12, 0.02, dist);
      float outer = smoothstep(0.72 + newBoost * 0.15, 0.08, dist);

      float flicker = 0.96 + 0.04 * sin(uTime * 3.2 + dist * 18.0);
      float breathe = 1.0 + pulse * 0.06 + hoverBoost * 0.18 + newBoost * 0.22;

      vec3 coreColor = mix(uColor, vec3(1.0), 0.55);
      vec3 haloColor = mix(uColor, vec3(1.0), 0.15);

      vec3 color =
        coreColor * core * 1.65 +
        haloColor * halo * 0.9 +
        uColor * outer * 0.32;

      float alpha =
        core * 0.95 +
        halo * 0.48 +
        outer * 0.18;

      color *= flicker * breathe;
      alpha *= flicker * min(1.0, breathe);

      if (alpha < 0.01) discard;

      gl_FragColor = vec4(color, alpha);
    }
  `
)

extend({ StarGlowMaterial })

function StarSprite({ star, worldPos, color, onClick, clusterHovered }) {
  const matRef = useRef()

  useFrame((state) => {
    if (!matRef.current) return
    matRef.current.uTime = state.clock.elapsedTime
    matRef.current.uHover += ((clusterHovered ? 1 : 0) - matRef.current.uHover) * 0.08
    matRef.current.uNew += ((star.isNew ? 1 : 0) - matRef.current.uNew) * 0.08
  })

  const baseScale = star.isNew ? 4.8 : 3.2

  return (
    <Billboard position={[worldPos.x, worldPos.y, worldPos.z]}>
      <mesh onClick={onClick}>
        <planeGeometry args={[baseScale, baseScale]} />
        <starGlowMaterial
          ref={matRef}
          uColor={new THREE.Color(color)}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </Billboard>
  )
}

export default function ConstellationCluster({ data, onStarClick }) {
  const [hovered, setHovered] = useState(false)
  const { camera, size } = useThree()

  function getScreenPosition(worldPos) {
    const vector = worldPos.clone().project(camera)
    return {
      x: (vector.x * 0.5 + 0.5) * size.width,
      y: (-vector.y * 0.5 + 0.5) * size.height,
    }
  }

  const starWorldPositions = useMemo(() => {
    return data.stars.map((star) => ({
      star,
      worldPos: new THREE.Vector3(
        data.center.x + star.x,
        data.center.y + star.y,
        data.center.z + star.z
      ),
    }))
  }, [data])

  return (
    <group
      onPointerEnter={() => {
        setHovered(true)
        document.body.style.cursor = 'pointer'
      }}
      onPointerLeave={() => {
        setHovered(false)
        document.body.style.cursor = 'crosshair'
      }}
    >
      {starWorldPositions.map(({ star, worldPos }, i) => (
        <StarSprite
          key={star.id || `${data.id}-${i}`}
          star={star}
          worldPos={worldPos}
          color={data.color}
          clusterHovered={hovered}
          onClick={(e) => {
            e.stopPropagation()
            const screen = getScreenPosition(worldPos)

            onStarClick({
              thought: star.thought || 'Some thoughts are too vast for words...',
              author: star.author || 'Anonymous',
              createdAt: star.createdAt || 'Just now',
              color: data.color,
              screenX: screen.x,
              screenY: screen.y,
            })
          }}
        />
      ))}

      {hovered && (
        <Line
          points={data.stars.map((s) => [
            data.center.x + s.x,
            data.center.y + s.y,
            data.center.z + s.z,
          ])}
          color={data.color}
          lineWidth={1}
          opacity={0.42}
          transparent
        />
      )}

      <Text
        position={[data.center.x, data.center.y + 14, data.center.z]}
        fontSize={hovered ? 2.8 : 2.2}
        color={data.color}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.15}
        fillOpacity={hovered ? 1 : 0.68}
      >
        {data.label}
      </Text>

      {hovered && (
        <pointLight
          position={[data.center.x, data.center.y, data.center.z]}
          color={data.color}
          intensity={1.6}
          distance={38}
        />
      )}
    </group>
  )
}
