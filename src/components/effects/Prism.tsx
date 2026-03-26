import { Canvas } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';

const PrismGeometry = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const vertices = new Float32Array([
      0, 1, 0,
      -0.866, -0.5, 0.5,
      0.866, -0.5, 0.5,
      0, -0.5, -1,
    ]);
    const indices = new Uint16Array([
      0, 1, 2,
      0, 2, 3,
      0, 3, 1,
      1, 3, 2,
    ]);
    geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    geo.setIndex(new THREE.BufferAttribute(indices, 1));
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <mesh ref={meshRef} geometry={geometry} scale={2}>
      <meshStandardMaterial
        color="#4a90e2"
        transparent
        opacity={0.3}
        metalness={0.9}
        roughness={0.1}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
};

const GeometricShapes = () => {
  const shapes = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 20; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 12,
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 6 - 2,
        ] as [number, number, number],
        rotation: [
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI,
        ] as [number, number, number],
        type: Math.floor(Math.random() * 3),
        scale: Math.random() * 0.5 + 0.3,
      });
    }
    return temp;
  }, []);

  return (
    <>
      {shapes.map((shape, i) => (
        <motion.mesh
          key={i}
          position={shape.position}
          rotation={shape.rotation}
          animate={{
            rotation: [
              shape.rotation[0] + Math.PI * 2,
              shape.rotation[1] + Math.PI * 2,
              shape.rotation[2] + Math.PI * 2,
            ],
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {shape.type === 0 && <boxGeometry args={[shape.scale, shape.scale, shape.scale]} />}
          {shape.type === 1 && <octahedronGeometry args={[shape.scale]} />}
          {shape.type === 2 && <tetrahedronGeometry args={[shape.scale]} />}
          <meshStandardMaterial
            color={['#6366f1', '#8b5cf6', '#06b6d4'][shape.type]}
            transparent
            opacity={0.2}
            metalness={0.8}
            roughness={0.2}
            wireframe
          />
        </motion.mesh>
      ))}
    </>
  );
};

const GridLines = () => {
  const lines = useMemo(() => {
    const temp = [];
    for (let i = -5; i <= 5; i++) {
      temp.push({
        start: [i, -4, -5] as [number, number, number],
        end: [i, 4, -5] as [number, number, number],
      });
      temp.push({
        start: [-6, i * 0.8, -5] as [number, number, number],
        end: [6, i * 0.8, -5] as [number, number, number],
      });
    }
    return temp;
  }, []);

  return (
    <>
      {lines.map((line, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([...line.start, ...line.end])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#4a90e2" transparent opacity={0.1} />
        </line>
      ))}
    </>
  );
};

export const Prism = () => {
  return (
    <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        style={{ 
          background: 'transparent',
          width: '100%',
          height: '100%'
        }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#6366f1" />
        <pointLight position={[-5, -5, 5]} intensity={0.5} color="#8b5cf6" />
        <PrismGeometry />
        <GeometricShapes />
        <GridLines />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-purple-900/30 to-slate-900/90 pointer-events-none" />
    </div>
  );
};
