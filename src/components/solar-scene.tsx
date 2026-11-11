"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  Line,
  Instances,
  Instance,
} from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
function Box({
  at,
  size,
  color,
}: {
  at: [number, number, number];
  size: [number, number, number];
  color: string;
}) {
  return <Instance position={at} scale={size} color={color} />;
}

function Panel({
  back = false,
  detailed = false,
}: {
  back?: boolean;
  detailed?: boolean;
}) {
  const texture = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 940;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = back ? "#D9E1E8" : "#5c7185";
    ctx.fillRect(0, 0, 512, 940);
    for (let r = 0; r < 22; r++)
      for (let col = 0; col < 6; col++) {
        ctx.fillStyle = (r + col) % 3 === 0 ? "#112b45" : "#0d2037";
        ctx.fillRect(6 + col * 84, 6 + r * 42, 80, 38);
        ctx.strokeStyle = "#34516b";
        ctx.lineWidth = 0.5;
        for (let k = 1; detailed && k < 5; k++) {
          ctx.beginPath();
          ctx.moveTo(6 + col * 84 + k * 16, 6 + r * 42);
          ctx.lineTo(6 + col * 84 + k * 16, 44 + r * 42);
          ctx.stroke();
        }
      }
    ctx.fillStyle = back ? "#D9E1E8" : "#8294a2";
    ctx.fillRect(2, 464, 508, 10);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [back, detailed]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <group>
      <mesh castShadow>
        <boxGeometry args={[1.3, 0.055, 2.38]} />
        <meshStandardMaterial
          color="#b9c0c7"
          metalness={0.9}
          roughness={0.32}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.029, 0]}>
        <planeGeometry args={[1.26, 2.34]} />
        <meshPhysicalMaterial
          map={texture}
          metalness={0.22}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.07}
        />
      </mesh>
      {back && (
        <mesh position={[0, -0.07, -0.55]}>
          <boxGeometry args={[0.3, 0.08, 0.18]} />
          <meshStandardMaterial color="#171b23" />
        </mesh>
      )}
      {back && (
        <group>
          <mesh position={[0.25, -0.038, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.35, 0.22]} />
            <meshBasicMaterial color="#f7f7f2" />
          </mesh>
          <Line
            points={[
              [-0.12, -0.09, -0.55],
              [-0.4, -0.12, -0.35],
              [-0.4, -0.12, 0.1],
            ]}
            color="#101820"
            lineWidth={3}
          />
          <Line
            points={[
              [0.12, -0.09, -0.55],
              [0.4, -0.12, -0.35],
              [0.4, -0.12, 0.1],
            ]}
            color="#101820"
            lineWidth={3}
          />
        </group>
      )}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.029, 0]}>
        <planeGeometry args={[1.26, 2.34]} />
        <meshPhysicalMaterial
          map={texture}
          metalness={0.12}
          roughness={0.3}
          clearcoat={1}
        />
      </mesh>
    </group>
  );
}
function Tree({
  at,
  purple = false,
}: {
  at: [number, number, number];
  purple?: boolean;
}) {
  return (
    <group position={at}>
      <mesh position={[0, 1.7, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.24, 3.4, 7]} />
        <meshStandardMaterial color="#5e4a3a" />
      </mesh>
      {[
        [0, 3.9, 0],
        [-0.9, 3.5, 0],
        [0.8, 3.6, 0.4],
        [0, 3.3, -0.8],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} castShadow>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshStandardMaterial
            color={purple ? (i % 2 ? "#9a88c9" : "#7e6db0") : "#6e7f4e"}
          />
        </mesh>
      ))}
    </group>
  );
}
function House({ stage }: { stage: number }) {
  return (
    <group>
      <Box at={[1, -0.23, 1.85]} size={[23, 0.4, 17.3]} color="#cdbb9c" />
      <Box at={[0, 3, 0]} size={[9, 6, 8]} color="#eadcc5" />
      <Box at={[0, 3.02, 0]} size={[9.13, 0.19, 8.14]} color="#d9cbb3" />
      <Box at={[0, 6.06, 0]} size={[9.3, 0.15, 8.3]} color="#f1e6d5" />
      {[-4, 4].map((z) => (
        <Box key={z} at={[0, 6.42, z]} size={[9, 0.7, 0.15]} color="#dfd1bb" />
      ))}
      {[-4.5, 4.5].map((x) => (
        <Box key={x} at={[x, 6.42, 0]} size={[0.15, 0.7, 8]} color="#dfd1bb" />
      ))}
      <Box at={[-3.25, 3.2, -4.12]} size={[2.3, 6.4, 0.25]} color="#b5623e" />
      {Array.from({ length: 28 }, (_, i) => (
        <Box
          key={i}
          at={[-3.25, 0.2 + i * 0.225, -4.26]}
          size={[2.3, 0.025, 0.01]}
          color="#c99a7e"
        />
      ))}
      {Array.from({ length: 28 }, (_, row) =>
        [0, 1].map((col) => (
          <Box
            key={row + "-" + col}
            at={[
              -4.15 + col * 0.98 + (row % 2) * 0.45,
              0.3 + row * 0.225,
              -4.27,
            ]}
            size={[0.018, 0.2, 0.015]}
            color="#c99a7e"
          />
        )),
      )}
      {[1.6, 4.65].map((y) =>
        [-0.9, 2.45].map((x) => (
          <group key={String(x) + y}>
            <Box at={[x, y, -4.06]} size={[2.05, 1.45, 0.12]} color="#2e2f33" />
            <Box
              at={[x, y, -4.14]}
              size={[1.91, 1.31, 0.03]}
              color={stage === 8 ? "#d39e63" : "#3d5570"}
            />
            <Box at={[x, y, -4.17]} size={[0.04, 1.34, 0.03]} color="#2e2f33" />
          </group>
        )),
      )}
      <Box at={[0, 3.08, -4.65]} size={[3.1, 0.2, 1.3]} color="#d9cbb3" />
      {Array.from({ length: 11 }, (_, i) => (
        <Box
          key={i}
          at={[-1.45 + i * 0.29, 3.65, -5.25]}
          size={[0.035, 1.1, 0.035]}
          color="#2b2b2e"
        />
      ))}
      <Box at={[0, 4.2, -5.25]} size={[3.1, 0.045, 0.045]} color="#2b2b2e" />
      <Box at={[6.5, 1.5, -1]} size={[4, 3, 6]} color="#e3d3ba" />
      <Box at={[6.5, 1.35, -4.06]} size={[3.5, 2.7, 0.1]} color="#5b5f63" />
      {Array.from({ length: 12 }, (_, i) => (
        <Box
          key={i}
          at={[6.5, 0.2 + i * 0.22, -4.13]}
          size={[3.5, 0.025, 0.025]}
          color="#929597"
        />
      ))}
      <group position={[6.5, 3.16, -1]} rotation={[0.14, 0, 0]}>
        <Box at={[0, 0, 0]} size={[4.6, 0.15, 6.6]} color="#a9532f" />
        {Array.from({ length: 14 }, (_, i) => (
          <mesh
            key={i}
            position={[-2.12 + i * 0.32, 0.08, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            castShadow
          >
            <cylinderGeometry
              args={[0.165, 0.165, 6.6, 10, 1, true, Math.PI / 2, Math.PI]}
            />
            <meshStandardMaterial
              color={i % 2 ? "#b96b47" : "#a9532f"}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <Box
            key={i}
            at={[0, 0.17, -3.25 + i * 1.12]}
            size={[4.6, 0.025, 0.025]}
            color="#96502f"
          />
        ))}
      </group>
      <mesh position={[-3.6, 6.7, 3.4]} castShadow>
        <cylinderGeometry args={[0.55, 0.6, 1.15, 16]} />
        <meshStandardMaterial color="#1e1f22" roughness={0.55} />
      </mesh>
      {stage >= 4 && (
        <group>
          {[-2.4, 0, 2.4].map((x) => (
            <group key={x}>
              {[-0.65, 1.25].map((z) => (
                <group key={z}>
                  <Box
                    at={[x, 6.2, z]}
                    size={[0.22, 0.1, 0.3]}
                    color="#8d9196"
                  />
                  <Box
                    at={[x, 6.4 + (z > 0 ? 0.48 : 0), z]}
                    size={[0.07, z > 0 ? 1.05 : 0.5, 0.07]}
                    color="#b9c0c7"
                  />
                </group>
              ))}
            </group>
          ))}
          {[-0.65, 1.25].map((z) => (
            <Box
              key={z}
              at={[0, 6.67 + (z > 0 ? 0.49 : 0), z]}
              size={[5.45, 0.08, 0.07]}
              color="#b9c0c7"
            />
          ))}
        </group>
      )}
      {(stage === 2 || stage >= 5) &&
        [-1.98, -0.66, 0.66, 1.98].map((x) => (
          <group
            key={x}
            position={[x, stage === 2 ? 7.8 : 6.98, 0.3]}
            rotation={[-0.26, 0, 0]}
          >
            <Panel />
            {stage === 2 && (
              <Box
                at={[0, 0.08, 0]}
                size={[1.31, 0.02, 2.39]}
                color="#2a93e2"
              />
            )}
          </group>
        ))}
      {stage === 3 && (
        <group>
          <Box at={[6.3, 0.2, -6.5]} size={[3, 0.3, 2]} color="#9d744e" />
          {[0, 1, 2, 3].map((i) => (
            <Box
              key={i}
              at={[6.3, 0.45 + i * 0.18, -6.5]}
              size={[2.7, 0.14, 1.7]}
              color="#c8a97e"
            />
          ))}
        </group>
      )}
      {stage >= 6 && (
        <group>
          {[-2.8, -1.65, -0.7].map((z, i) => (
            <Box
              key={z}
              at={[8.58, 1.6, z]}
              size={[0.17, i === 1 ? 0.65 : 0.4, i === 1 ? 0.48 : 0.3]}
              color="#e7e9ec"
            />
          ))}
          <Line
            points={[
              [2.7, 7.1, 0.4],
              [4.4, 7.1, -3.8],
              [4.4, 3.3, -3.8],
              [8.6, 3.3, -3.8],
              [8.6, 1.9, -2.8],
              [8.6, 1.9, -0.7],
            ]}
            color="#fdbe17"
            lineWidth={3}
          />
          <Line
            points={[
              [8.7, 1.5, -1.65],
              [8.7, 1.5, -0.7],
            ]}
            color="#2a93e2"
            lineWidth={3}
          />
          <mesh position={[8.69, 1.7, -1.65]} rotation={[0, Math.PI / 2, 0]}>
            <circleGeometry args={[0.07, 16]} />
            <meshBasicMaterial
              color={stage >= 7 ? "#2fbf71" : "#5a5f66"}
              toneMapped={false}
            />
          </mesh>
        </group>
      )}
      <Box at={[1, 0, -7.8]} size={[23, 0.1, 2]} color="#d8d2c6" />
      <Box at={[1, -0.08, -11]} size={[23, 0.1, 4.3]} color="#787674" />
      <Box at={[-3, 0.25, -5.8]} size={[9, 0.5, 0.2]} color="#e3d3ba" />
      {Array.from({ length: 24 }, (_, i) => (
        <Box
          key={i}
          at={[-7.4 + i * 0.38, 0.8, -5.8]}
          size={[0.035, 1.15, 0.035]}
          color="#2b2b2e"
        />
      ))}
      <Tree at={[-6, 0, -7]} purple />
      <Tree at={[-6, 0, 5]} />
      {[
        [-15, 3, 9],
        [15, 2.5, 10],
        [-14, 2, -4],
        [16, 3, -4],
      ].map((p, i) => (
        <Box
          key={i}
          at={p as [number, number, number]}
          size={[6, p[1] * 2, 7]}
          color="#e0d2bf"
        />
      ))}
      {[-1, 0, 1].map((x, i) => (
        <mesh key={i} position={[x * 55, -3, 65 + i * 10]} scale={[1.8, 1, 1]}>
          <coneGeometry args={[35, 28 + i * 10, 5]} />
          <meshStandardMaterial color={i === 1 ? "#b9b3b6" : "#9c8f86"} />
        </mesh>
      ))}
    </group>
  );
}
const cameras: [[number, number, number], [number, number, number]][] = [
  [
    [17, 18, -21],
    [1, 4, 0],
  ],
  [
    [8, 16, -11],
    [0, 6, 0.4],
  ],
  [
    [13, 8, -18],
    [4, 2, -3],
  ],
  [
    [9, 12, -13],
    [0, 5.8, 0],
  ],
  [
    [11, 13, -16],
    [0, 5, 0],
  ],
  [
    [16, 5.5, -7],
    [7.5, 3.2, -2],
  ],
  [
    [12.5, 2.2, -3.5],
    [8.6, 1.6, -1.6],
  ],
  [
    [20, 16, -29],
    [1, 3.3, 0],
  ],
];
function Rig({
  stage,
  product,
  back,
  onReady,
  onFail,
}: {
  stage: number;
  product: boolean;
  back: boolean;
  onReady: () => void;
  onFail: () => void;
}) {
  const { camera, invalidate, gl } = useThree(),
    target = useRef(new THREE.Vector3()),
    frames = useRef(0),
    slow = useRef(0);
  const reduced =
    typeof window !== "undefined" &&
    (matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("reduce-motion"));
  useEffect(() => {
    frames.current = 0;
    invalidate();
  }, [stage, back, product, invalidate]);
  useFrame((_, dt) => {
    slow.current =
      dt > 1 / 30 ? slow.current + dt : Math.max(0, slow.current - dt);
    if (slow.current > 4) {
      onFail();
      slow.current = 0;
    }
    const [p, t] = product
      ? [
          [0, 1, 5.8],
          [0, 0, 0],
        ]
      : cameras[Math.max(0, Math.min(7, stage - 1))];
    const pos = new THREE.Vector3(...p);
    if (!product && gl.domElement.clientWidth < 600)
      pos
        .sub(new THREE.Vector3(...t))
        .multiplyScalar(1.15)
        .add(new THREE.Vector3(...t));
    camera.position.lerp(pos, reduced ? 1 : 1 - Math.exp(-dt * 5));
    target.current.lerp(
      new THREE.Vector3(...t),
      reduced ? 1 : 1 - Math.exp(-dt * 5),
    );
    camera.lookAt(target.current);
    if (camera.position.distanceTo(pos) > 0.005 || frames.current < 4)
      invalidate();
    if (frames.current++ === 2) {
      onReady();
      (window as unknown as { kantatiRender: unknown }).kantatiRender = {
        calls: gl.info.render.calls,
        triangles: gl.info.render.triangles,
        stage,
        cameraMode: reduced ? "cut" : "damped",
        cameraPosition: camera.position.toArray(),
      };
    }
  });
  return null;
}
function Sky({ top, horizon }: { top: string; horizon: string }) {
  const { size, viewport } = useThree();
  const uniforms = useMemo(
    () => ({
      top: { value: new THREE.Color(top) },
      bottom: { value: new THREE.Color(horizon) },
      height: { value: size.height * viewport.dpr },
    }),
    [top, horizon, size.height, viewport.dpr],
  );
  return (
    <mesh renderOrder={-1}>
      <sphereGeometry args={[180, 24, 16]} />
      <shaderMaterial
        side={THREE.BackSide}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={
          "void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
        }
        fragmentShader={[
          "uniform vec3 top;uniform vec3 bottom;uniform float height;",
          "void main(){float h=smoothstep(.2,1.,gl_FragCoord.y/height);gl_FragColor=vec4(mix(bottom,top,h),1.);",
          "#include <colorspace_fragment>",
          "}",
        ].join(String.fromCharCode(10))}
      />
    </mesh>
  );
}
export default function SolarScene({
  stage = 9,
  product = false,
  back = false,
  sun = 0.3,
  onReady,
  onFail,
}: {
  stage?: number;
  product?: boolean;
  back?: boolean;
  sun?: number;
  onReady: () => void;
  onFail: () => void;
}) {
  const angles = [
    [75, 8],
    [65, 24],
    [55, 38],
    [40, 50],
    [20, 60],
    [0, 66],
    [330, 58],
    [285, 5],
  ];
  const [az, el] =
    stage === 9
      ? [80 - 160 * sun, 8 + 60 * Math.sin(Math.PI * sun)]
      : angles[Math.max(0, stage - 1)] || angles[7];
  const a = THREE.MathUtils.degToRad(az),
    e = THREE.MathUtils.degToRad(el);
  const top = stage === 8 ? "#263e69" : stage === 1 ? "#547fa9" : "#3f86bd";
  const horizon = stage === 8 ? "#eead83" : stage === 1 ? "#f4c49e" : "#d3e4ed";
  const target = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(0, 3, 0);
    return o;
  }, []);
  return (
    <Canvas
      className="solar-canvas"
      shadows={{ type: THREE.VSMShadowMap }}
      dpr={[1, 1.5]}
      frameloop="demand"
      camera={{
        position: product ? [0, 1, 5.8] : [19, 12, -26],
        fov: product ? 32 : 36,
      }}
      gl={{
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: process.env.NODE_ENV === "development",
        toneMapping: THREE.NeutralToneMapping,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", onFail);
        gl.setClearColor(
          product ? "#0b1829" : stage === 8 ? "#e7b58e" : "#e8ddc9",
        );
      }}
      fallback={null}
    >
      <color attach="background" args={[product ? "#0b1829" : horizon]} />
      {!product && <Sky top={top} horizon={horizon} />}
      <hemisphereLight
        args={["#bfdcf4", "#8c7758", product ? 0.7 : stage === 7 ? 1.2 : 0.6]}
      />
      <primitive object={target} />
      <directionalLight
        target={target}
        position={[
          Math.sin(a) * Math.cos(e) * 35,
          3 + Math.sin(e) * 35,
          -Math.cos(a) * Math.cos(e) * 35,
        ]}
        intensity={product ? 2.4 : 2.8}
        color={el < 12 ? "#ffc08c" : "#fff4e3"}
        castShadow
        shadow-mapSize={
          matchMedia("(max-width:767px)").matches ? [1024, 1024] : [2048, 2048]
        }
        shadow-camera-near={0.1}
        shadow-camera-far={90}
        shadow-camera-left={-13}
        shadow-camera-right={13}
        shadow-camera-top={13}
        shadow-camera-bottom={-13}
        shadow-bias={-0.001}
        shadow-radius={3}
        shadow-blurSamples={8}
        shadow-normalBias={0.045}
      />
      <Environment
        resolution={64}
        frames={1}
        environmentIntensity={product ? 0.7 : 0.25}
      >
        <Lightformer
          position={[0, 8, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[15, 8, 1]}
          intensity={0.6}
          color="#cfe3f2"
        />
        <Lightformer
          position={[2, 3, 5]}
          rotation={[0, Math.PI, 0]}
          scale={[1, 8, 1]}
          intensity={3}
          color="#ffffff"
        />
      </Environment>
      {product ? (
        <group rotation={[back ? Math.PI + 1.15 : 1.15, 0.35, 0.13]}>
          <Panel back={back} detailed />
        </group>
      ) : (
        <>
          <fog attach="fog" args={[horizon, 65, 170]} />
          <Instances limit={512} castShadow receiveShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial roughness={0.75} />
            <House stage={stage} />
          </Instances>
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.5, 0]}
            receiveShadow
          >
            <planeGeometry args={[250, 250]} />
            <meshStandardMaterial color="#d8c8ad" />
          </mesh>
        </>
      )}
      <Rig
        stage={stage}
        product={product}
        back={back}
        onReady={onReady}
        onFail={onFail}
      />
    </Canvas>
  );
}
