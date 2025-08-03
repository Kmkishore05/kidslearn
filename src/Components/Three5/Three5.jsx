import React, { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree, useLoader } from "@react-three/fiber";
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import * as THREE from 'three';

// OrbitControls as a component
function CameraControls() {
  const { camera, gl } = useThree();
  const controls = useRef();

  useFrame(() => controls.current && controls.current.update());

  useEffect(() => {
    controls.current = new OrbitControls(camera, gl.domElement);
    controls.current.enableDamping = true;
    controls.current.dampingFactor = 0.1;
    controls.current.minDistance = 2; // Reduced to allow closer zoom
    controls.current.maxDistance = 50; // Adjusted to limit how far users can zoom out
    controls.current.maxPolarAngle = Math.PI / 2;
    return () => controls.current.dispose();
  }, [camera, gl.domElement]);

  return null;
}

// GLTF Loader for the 3D model (volcano)
function Model(props) {
  const gltf = useLoader(GLTFLoader, "/volcano1.glb");
  const { scene } = gltf;

  return <primitive object={scene} {...props} />;
}

// Fallback component while model is loading
function Loader() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="gray" />
    </mesh>
  );
}

// Main Canvas component
function Three5() {
  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
      <Canvas
        shadows
        camera={{ fov: 75, position: [0, 10, 20] }} // Moved camera closer to the model
        style={{ width: '100%', height: '100%' }}
      >
        {/* Background color */}
        <color attach="background" args={["#101010"]} />

        {/* Lighting */}
        <ambientLight intensity={0.6} />
        <directionalLight
          position={[5, 10, 5]}
          castShadow
          intensity={1}
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />

        {/* Orbit Controls */}
        <CameraControls />

        {/* Load Model */}
        <Suspense fallback={<Loader />}>
          <Model scale={5} />
        </Suspense>

        {/* Ground plane to receive shadows */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[500, 500]} />
          <shadowMaterial transparent opacity={0.3} />
        </mesh>
      </Canvas>

      {/* Text about the volcano */}
      <div style={{
        position: 'absolute',
        bottom: '10px',
        left: '50%',
        transform: 'translateX(-50%)',
        color: 'white',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        padding: '10px',
        borderRadius: '5px',
        textAlign: 'center'
      }}>
        <h2>Volcano Model</h2>
        <p>This is a 3D model of a volcano. You can interact with the model to explore different angles and perspectives.</p>
      </div>
    </div>
  );
}

export default Three5;
