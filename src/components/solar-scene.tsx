"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  Line,
  Instances,
  Instance,
} from "@react-three/drei";
import {
  useEffect,
  useMemo,
  useRef,
  createContext,
  useContext,
  type RefObject,
} from "react";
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
          <meshStandardMaterial color={purple ? "#8a78a6" : "#72806b"} />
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
      <InstallationSystem stage={stage} />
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
      ].map((p, i) => (
        <Box
          key={i}
          at={p as [number, number, number]}
          size={[6, p[1] * 2, 7]}
          color="#e0d2bf"
        />
      ))}
      <mesh position={[0, -10, 90]} scale={[95, 17, 18]}>
        <sphereGeometry args={[1, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#a9b0b8" roughness={1} />
      </mesh>
    </group>
  );
}
const cameras: [[number, number, number], [number, number, number], number][] =
  [
    [[19, 11, -27], [1, 3.2, 0], 34],
    [[9, 15, -12], [0, 6.2, 0.3], 34],
    [[7.5, 10.5, -9.5], [0, 6.5, 0.3], 32],
    [[8.5, 11.5, -11], [0, 6.8, 0.3], 32],
    [[15.5, 5.2, -8], [7.6, 3, -2.2], 36],
    [[21, 9, -28], [1, 3.6, 0], 34],
  ];
const completeProgress = { current: 1 };
const ProgressContext = createContext<RefObject<number>>(completeProgress);
function ease(a: number, b: number, p: number) {
  const x = THREE.MathUtils.clamp((p - a) / (b - a), 0, 1);
  return 1 - Math.pow(1 - x, 3);
}
function Wire({
  points,
  color,
  start,
  end,
  stage,
  dashed = false,
}: {
  points: [number, number, number][];
  color: string;
  start: number;
  end: number;
  stage: number;
  dashed?: boolean;
}) {
  const progress = useContext(ProgressContext);
  const line = useMemo(() => {
    const path = new THREE.CurvePath<THREE.Vector3>();
    for (let i = 1; i < points.length; i++)
      path.add(
        new THREE.LineCurve3(
          new THREE.Vector3(...points[i - 1]),
          new THREE.Vector3(...points[i]),
        ),
      );
    const geometry = new THREE.BufferGeometry().setFromPoints(
      path.getSpacedPoints(100),
    );
    const material = dashed
      ? new THREE.LineDashedMaterial({ color, dashSize: 0.15, gapSize: 0.08 })
      : new THREE.LineBasicMaterial({ color });
    const object = new THREE.Line(geometry, material);
    object.computeLineDistances();
    return object;
  }, [points, color, dashed]);
  useEffect(
    () => () => {
      line.geometry.dispose();
      line.material.dispose();
    },
    [line],
  );
  useFrame(() =>
    line.geometry.setDrawRange(
      0,
      Math.ceil(
        101 *
          (stage > 5 || matchMedia("(prefers-reduced-motion: reduce)").matches
            ? 1
            : ease(start, end, progress.current)),
      ),
    ),
  );
  return <primitive object={line} />;
}
function InstallationSystem({ stage }: { stage: number }) {
  const progress = useContext(ProgressContext);
  const anchors = useRef<THREE.Group>(null),
    rails = useRef<THREE.Group>(null),
    modules = useRef<THREE.Group>(null),
    zone = useRef<THREE.Mesh>(null),
    boxes = useRef<THREE.Group>(null),
    led = useRef<THREE.Mesh>(null);
  useFrame(() => {
    const p = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 1
      : progress.current;
    if (anchors.current)
      anchors.current.children.forEach(
        (child, i) =>
          (child.scale.y =
            stage > 3
              ? 1
              : Math.max(0.001, ease(i * 0.025, 0.3 + i * 0.025, p))),
      );
    if (rails.current) {
      rails.current.position.x = stage > 3 ? 0 : -6 * (1 - ease(0.25, 0.55, p));
      rails.current.visible = stage > 3 || p > 0.25;
    }
    if (modules.current)
      modules.current.children.forEach((child, i) => {
        child.position.y =
          6.98 +
          (stage > 4
            ? 0
            : 0.8 * (1 - ease(0.08 + 0.14 * i, 0.3 + 0.14 * i, p)));
        child.visible = stage > 4 || p >= 0.08 + 0.14 * i;
      });
    if (zone.current)
      (zone.current.material as THREE.MeshBasicMaterial).opacity =
        0.08 * ease(0.05, 0.35, p);
    if (boxes.current)
      boxes.current.scale.setScalar(
        stage > 5 ? 1 : Math.max(0.001, ease(0.3, 0.5, p)),
      );
    if (led.current) led.current.visible = stage === 6 && p >= 0.2;
  });
  return (
    <>
      {stage === 2 && (
        <group>
          <mesh
            ref={zone}
            position={[0, 6.16, 0.3]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[5.6, 3.2]} />
            <meshBasicMaterial
              color="#fdbe17"
              transparent
              opacity={0.08}
              depthWrite={false}
            />
          </mesh>
          <Line
            points={[
              [-2.8, 6.17, -1.3],
              [2.8, 6.17, -1.3],
              [2.8, 6.17, 1.9],
              [-2.8, 6.17, 1.9],
              [-2.8, 6.17, -1.3],
            ]}
            color="#fdbe17"
            lineWidth={1}
          />
        </group>
      )}
      {stage >= 3 && (
        <>
          <group ref={anchors}>
            {[-2.4, 0, 2.4].flatMap((x) =>
              [-0.65, 1.25].map((z) => (
                <group key={x + "," + z} position={[x, 6.15, z]}>
                  <Box
                    at={[0, 0.05, 0]}
                    size={[0.22, 0.1, 0.3]}
                    color="#8d9196"
                  />
                  <Box
                    at={[0, z > 0 ? 0.53 : 0.27, 0]}
                    size={[0.07, z > 0 ? 1.05 : 0.5, 0.07]}
                    color="#b9c0c7"
                  />
                </group>
              )),
            )}
          </group>
          <group ref={rails}>
            {[-0.65, 1.25].map((z) => (
              <Box
                key={z}
                at={[0, 6.67 + (z > 0 ? 0.49 : 0), z]}
                size={[5.45, 0.08, 0.07]}
                color="#b9c0c7"
              />
            ))}
          </group>
        </>
      )}
      {stage >= 4 && (
        <group ref={modules}>
          {[-1.98, -0.66, 0.66, 1.98].map((x) => (
            <group key={x} position={[x, 6.98, 0.3]} rotation={[-0.26, 0, 0]}>
              <Panel />
            </group>
          ))}
        </group>
      )}
      {stage >= 5 && (
        <>
          <group ref={boxes}>
            {[-2.8, -1.65, -0.7].map((z, i) => (
              <Box
                key={z}
                at={[8.58, 1.6, z]}
                size={[0.17, i === 1 ? 0.65 : 0.4, i === 1 ? 0.48 : 0.3]}
                color="#e7e9ec"
              />
            ))}
          </group>
          <Wire
            stage={stage}
            points={[
              [2.7, 7.05, 0.4],
              [4.38, 7.05, 0.4],
              [4.38, 6.8, -3.85],
              [4.6, 6.8, -3.85],
              [4.6, 3.3, -3.85],
              [8.65, 3.3, -3.85],
              [8.69, 1.9, -2.8],
              [8.69, 1.6, -2.8],
              [8.69, 1.6, -1.65],
            ]}
            color="#fdbe17"
            start={0.05}
            end={0.45}
          />
          <Wire
            stage={stage}
            points={[
              [8.69, 1.5, -1.65],
              [8.69, 1.5, -0.7],
              [8.69, 1.5, 0.5],
              [8.69, 0.7, 0.5],
            ]}
            color="#2a93e2"
            start={0.45}
            end={0.7}
          />
          <Wire
            stage={stage}
            points={[
              [2.4, 6.8, 1.25],
              [4.45, 6.8, 1.25],
              [4.6, 6.8, -3.7],
              [4.6, 0.1, -3.7],
            ]}
            color="#b6c044"
            start={0.6}
            end={0.8}
            dashed
          />
          <mesh
            ref={led}
            position={[8.69, 1.7, -1.65]}
            rotation={[0, Math.PI / 2, 0]}
          >
            <circleGeometry args={[0.07, 16]} />
            <meshBasicMaterial color="#2fbf71" toneMapped={false} />
          </mesh>
        </>
      )}
    </>
  );
}
function ProductTurn({ back }: { back: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const initialAngle = useRef(back ? Math.PI + 1.15 : 1.15);
  const { invalidate } = useThree();
  useEffect(() => invalidate(), [back, invalidate]);
  useFrame((_, dt) => {
    if (!ref.current) return;
    const goal = back ? Math.PI + 1.15 : 1.15;
    ref.current.rotation.x = THREE.MathUtils.lerp(
      ref.current.rotation.x,
      goal,
      matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 1
        : 1 - Math.exp(-5 * Math.min(dt, 1 / 30)),
    );
    if (Math.abs(ref.current.rotation.x - goal) > 0.001) invalidate();
  });
  return (
    <group ref={ref} rotation={[initialAngle.current, 0.35, 0.13]}>
      <Panel back detailed />
    </group>
  );
}
function Rig({
  stage,
  product,
  back,
  onReady,
  onFail,
  hero,
}: {
  hero?: boolean;
  stage: number;
  product: boolean;
  back: boolean;
  onReady: () => void;
  onFail: () => void;
}) {
  const { camera, invalidate, gl } = useThree(),
    target = useRef(new THREE.Vector3()),
    frames = useRef(0),
    slow = useRef(0),
    initialized = useRef(false),
    scheduledFrame = useRef(false);
  const reduced =
    typeof window !== "undefined" &&
    (matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("reduce-motion"));
  useEffect(() => {
    const update = () => invalidate();
    window.addEventListener("cx-scroll", update);
    return () => window.removeEventListener("cx-scroll", update);
  }, [invalidate]);
  useEffect(() => {
    frames.current = 0;
    invalidate();
  }, [stage, back, product, invalidate]);
  useFrame((_, dt) => {
    // A demand-driven canvas may be idle for seconds. That gap is not a slow frame.
    const consecutiveFrame = scheduledFrame.current && dt < 0.25;
    slow.current =
      consecutiveFrame && dt > 1 / 30
        ? slow.current + dt
        : Math.max(0, slow.current - Math.min(dt, 0.05));
    const animationDt = Math.min(dt, 1 / 30);
    if (slow.current > 4) {
      onFail();
      slow.current = 0;
    }
    const portraitHero =
      hero && gl.domElement.clientWidth / gl.domElement.clientHeight < 0.8;
    const [p, t, fov] = portraitHero
      ? [[28, 14, -40], [1, 0, 0], 40]
      : product
        ? [[0, 1, 5.8], [0, 0, 0], 32]
        : cameras[Math.max(0, Math.min(5, stage - 1))];
    const pos = new THREE.Vector3(...p);
    if (!product && gl.domElement.clientWidth < 600)
      pos
        .sub(new THREE.Vector3(...t))
        .multiplyScalar(1.15)
        .add(new THREE.Vector3(...t));
    const destination = new THREE.Vector3(...t);
    const lens = camera as THREE.PerspectiveCamera;
    const filmOffset =
      !product &&
      gl.domElement.clientWidth >= 1080 &&
      gl.domElement.clientWidth / gl.domElement.clientHeight > 1.2
        ? -6
        : 0;
    // A newly visible canvas starts at its current shot, rather than flying in from
    // the Canvas constructor's default position every time it is remounted.
    if (!initialized.current) {
      camera.position.copy(pos);
      target.current.copy(destination);
      lens.fov = fov;
      lens.filmOffset = filmOffset;
      lens.updateProjectionMatrix();
      initialized.current = true;
    }
    const blend = reduced ? 1 : 1 - Math.exp(-animationDt * 3.2);
    camera.position.lerp(pos, blend);
    target.current.lerp(destination, blend);
    const nextFov = THREE.MathUtils.lerp(lens.fov, fov, blend);
    if (lens.fov !== nextFov || lens.filmOffset !== filmOffset) {
      lens.fov = nextFov;
      lens.filmOffset = filmOffset;
      lens.updateProjectionMatrix();
    }
    camera.lookAt(target.current);
    scheduledFrame.current =
      camera.position.distanceTo(pos) > 0.005 ||
      target.current.distanceTo(destination) > 0.005 ||
      Math.abs(lens.fov - fov) > 0.005 ||
      frames.current < 4;
    if (scheduledFrame.current) invalidate();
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
  hero = false,
  progressRef,
  onReady,
  onFail,
}: {
  stage?: number;
  product?: boolean;
  back?: boolean;
  sun?: number;
  hero?: boolean;
  progressRef?: RefObject<number>;
  onReady: () => void;
  onFail: () => void;
}) {
  const angles = [
    [70, 12],
    [65, 24],
    [58, 36],
    [45, 48],
    [25, 56],
    [290, 22],
  ];
  const [az, el] = angles[Math.max(0, Math.min(5, stage - 1))];
  const a = THREE.MathUtils.degToRad(az),
    e = THREE.MathUtils.degToRad(el);
  const top = stage === 6 ? "#263e69" : "#3f78a8";
  const horizon = stage === 6 ? "#eead83" : "#e6d3bc";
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
        toneMapping: THREE.AgXToneMapping,
        toneMappingExposure: 0.95,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", onFail);
        gl.setClearColor(
          product ? "#e6e0d6" : stage === 8 ? "#e7b58e" : "#e8ddc9",
        );
      }}
      fallback={null}
    >
      <color attach="background" args={[product ? "#e6e0d6" : horizon]} />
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
        color={el <= 24 ? "#ffc08c" : "#fff4e3"}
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
        <ProductTurn back={back} />
      ) : (
        <>
          <fogExp2 attach="fog" args={[horizon, 0.008]} />
          <Instances limit={512} castShadow receiveShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial roughness={0.75} />
            <ProgressContext.Provider value={progressRef ?? completeProgress}>
              <House stage={stage} />
            </ProgressContext.Provider>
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
        hero={hero}
        product={product}
        back={back}
        onReady={onReady}
        onFail={onFail}
      />
    </Canvas>
  );
}
