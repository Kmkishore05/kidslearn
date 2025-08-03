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
    controls.current.minDistance = 1;
    controls.current.maxDistance = 20;
    controls.current.maxPolarAngle = Math.PI / 2; // Restrict vertical rotation
    return () => controls.current.dispose();
  }, [camera, gl.domElement]);

  return null;
}

// GLTF Loader for the 3D model with continuous walking animation
function Model(props) {
  const gltf = useLoader(GLTFLoader, "/scene.gltf");
  const { scene, animations } = gltf;
  const mixer = useRef();

  useEffect(() => {
    if (animations.length) {
      mixer.current = new THREE.AnimationMixer(scene);
      animations.forEach((clip) => {
        const action = mixer.current.clipAction(clip);
        action.play();
        action.loop = THREE.LoopRepeat; // Set the animation to loop
        action.timeScale = 2.0; // Speed up the animation if needed
      });
    }
    return () => mixer.current?.stopAllAction();
  }, [animations, scene]);

  useFrame((state, delta) => {
    mixer.current?.update(delta);
  });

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
function Three1() {
  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
      <Canvas
        shadows
        camera={{ fov: 45, position: [0, 2, 5] }}
        style={{ width: '100%', height: '100%' }}
      >
        {/* Background color */}
        <color attach="background" args={["#101010"]} />

        {/* Lighting */}
        <ambientLight intensity={1} />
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
          <Model scale={1} />
        </Suspense>

        {/* Ground plane to receive shadows */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[100, 100]} />
          <shadowMaterial transparent opacity={0.3} />
        </mesh>
      </Canvas>

      {/* Text about the robot */}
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
        <h2>Robot Model</h2>
        <p>This is a 3D model of a walking robot. The animation is set to loop continuously, giving the impression of an ongoing walking cycle. This model showcases realistic motion and can be used for various interactive applications.</p>
      </div>
    </div>
  );
}

export default Three1;
