import React, { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree, useLoader } from "@react-three/fiber";
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import * as THREE from 'three';
import sun from "../../assets/sun_texture.jpeg";
import mercury from "../../assets/mercury_texture.jpeg";
import venus from "../../assets/venus_texture.jpeg";
import earth from "../../assets/earth_texture.jpeg";
import mars from "../../assets/mars_texture.jpeg";
import jupiter from "../../assets/jupiter_texture.jpeg";
import saturn from "../../assets/saturn_texture.jpeg";
import saturnring from "../../assets/saturn_ring_texture.png";
import uranus from "../../assets/uranus_texture.jpeg";
import neptune from "../../assets/neptune_texture.jpeg";
import moonTexture from "../../assets/moon_texture.jpeg";
import starfield from "../../assets/spaback.jpg";

// OrbitControls as a component
function CameraControls() {
  const { camera, gl } = useThree();
  const controls = useRef();

  useFrame(() => controls.current && controls.current.update());

  useEffect(() => {
    controls.current = new OrbitControls(camera, gl.domElement);
    controls.current.enableDamping = true;
    controls.current.dampingFactor = 0.1;
    controls.current.minDistance = 10;
    controls.current.maxDistance = 500;
    controls.current.maxPolarAngle = Math.PI / 2; // Restrict vertical rotation
    return () => controls.current.dispose();
  }, [camera, gl.domElement]);

  return null;
}

// Planet component with textures and optional moon
function Planet({
  position,
  size,
  orbitRadius,
  speed,
  texturePath,
  ringTexturePath,
  fallbackColor,
  hasMoon,
  moonSize = 0.27,
  moonOrbitRadius = 2,
  moonSpeedMultiplier = 2,
}) {
  const planetRef = useRef();
  const theta = useRef(0); // Initial angle for the planet's orbit
  const moonTheta = useRef(0); // Initial angle for the moon's orbit

  // Load the planet texture
  const texture = texturePath ? useLoader(THREE.TextureLoader, texturePath) : null;
  const ringTexture = ringTexturePath ? useLoader(THREE.TextureLoader, ringTexturePath) : null;
  const moonTex = hasMoon ? useLoader(THREE.TextureLoader, moonTexture) : null;

  useFrame(() => {
    // Planet's orbit around the sun
    theta.current += speed;
    const x = orbitRadius * Math.cos(theta.current);
    const z = orbitRadius * Math.sin(theta.current);
    planetRef.current.position.set(x, position[1], z);

    // Moon's orbit around the planet (if applicable)
    if (hasMoon && planetRef.current) {
      moonTheta.current += speed * moonSpeedMultiplier; // Moon orbits faster than the planet
      const moonX = moonOrbitRadius * Math.cos(moonTheta.current); // Moon's distance from the planet
      const moonZ = moonOrbitRadius * Math.sin(moonTheta.current); // Moon's distance from the planet
      planetRef.current.children[1].position.set(moonX, 0, moonZ); // Moon's position relative to the planet
    }
  });

  return (
    <group ref={planetRef} position={position}>
      {/* Planet sphere */}
      <mesh>
        <sphereGeometry args={[size, 32, 32]} />
        {texture ? (
          <meshStandardMaterial map={texture} />
        ) : (
          <meshStandardMaterial color={fallbackColor} />
        )}
      </mesh>

      {/* Saturn's rings */}
      {ringTexture && (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[size + 0.5, size + 1.5, 64]} />
          <meshStandardMaterial map={ringTexture} side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* Moon orbiting the planet (if applicable) */}
      {hasMoon && (
        <mesh position={[moonOrbitRadius, 0, 0]}>
          <sphereGeometry args={[moonSize, 32, 32]} />
          <meshStandardMaterial map={moonTex} />
        </mesh>
      )}
    </group>
  );
}

// Solar system with planets and the Moon orbiting Earth
function SolarSystem() {
  return (
    <>
      {/* Sun with a texture but no emissive material */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[5, 32, 32]} />
        <meshBasicMaterial map={useLoader(THREE.TextureLoader, sun)} />
      </mesh>

      {/* Planets with textures or fallback colors */}
      <Planet
        position={[0, 0, 0]}
        size={0.5}
        orbitRadius={10}
        speed={0.02}
        texturePath={mercury}
        fallbackColor="gray"
      />
      <Planet
        position={[0, 0, 0]}
        size={0.9}
        orbitRadius={15}
        speed={0.015}
        texturePath={venus}
        fallbackColor="yellow"
      />

      {/* Earth with Moon */}
      <Planet
        position={[0, 0, 0]}
        size={1}
        orbitRadius={20}
        speed={0.01}
        texturePath={earth}
        fallbackColor="blue"
        hasMoon={true}
        moonSize={0.27}
        moonOrbitRadius={2}
        moonSpeedMultiplier={2}
      />

      <Planet
        position={[0, 0, 0]}
        size={0.6}
        orbitRadius={25}
        speed={0.008}
        texturePath={mars}
        fallbackColor="red"
      />
      <Planet
        position={[0, 0, 0]}
        size={2.5}
        orbitRadius={35}
        speed={0.005}
        texturePath={saturn}
        ringTexturePath={saturnring}
        fallbackColor="orange"
      />
      <Planet
        position={[0, 0, 0]}
        size={2}
        orbitRadius={45}
        speed={0.004}
        texturePath={jupiter}
        fallbackColor="beige"
      />
      <Planet
        position={[0, 0, 0]}
        size={1.5}
        orbitRadius={55}
        speed={0.003}
        texturePath={uranus}
        fallbackColor="lightblue"
      />
      <Planet
        position={[0, 0, 0]}
        size={1.4}
        orbitRadius={65}
        speed={0.002}
        texturePath={neptune}
        fallbackColor="darkblue"
      />
    </>
  );
}

// Starry background sphere component
function StarryBackground() {
  const texture = useLoader(THREE.TextureLoader, starfield);

  return (
    <mesh>
      <sphereGeometry args={[1000, 64, 64]} /> {/* Large sphere for background */}
      <meshBasicMaterial map={texture} side={THREE.BackSide} /> {/* Inverted normals */}
    </mesh>
  );
}

// Fallback component while model is loading
function Loader() {
  return (
    <mesh>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="gray" />
    </mesh>
  );
}

// Main Canvas component
function Three2() {
  return (
    <div style={{ position: "absolute", top: 0, left: 0, width: "100vw", height: "100vh", margin: 0, padding: 0, overflow: "hidden" }}>
      <Canvas
        shadows
        camera={{ fov: 60, position: [0, 50, 100] }}
        style={{ width: "100%", height: "100%" }}
      >
        {/* Starry background */}
        <StarryBackground />

        {/* Lighting */}
        <ambientLight intensity={1} />
        <directionalLight
          position={[10, 20, 10]}
          castShadow
          intensity={1}
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />

        {/* Orbit Controls */}
        <CameraControls />

        <Suspense fallback={<Loader />}>
          <SolarSystem />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default Three2;
