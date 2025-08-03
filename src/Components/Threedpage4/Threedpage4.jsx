import { OrbitControls, Box, useKeyboardControls } from "@react-three/drei";
import { RigidBody } from "@react-three/rapier";
import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Controls } from "./Appspy"; 


export const ThreeDPage = () => {
  const cube = useRef();
  const kicker = useRef();
  const isOnFloor = useRef(false);
  const speed = useRef(2);
  const [hover, setHover] = useState(false);
  const [start, setStart] = useState(false);

  // Keyboard control hooks
  const jumpPressed = useKeyboardControls((state) => state[Controls.jump]);
  const leftPressed = useKeyboardControls((state) => state[Controls.left]);
  const rightPressed = useKeyboardControls((state) => state[Controls.right]);
  const backPressed = useKeyboardControls((state) => state[Controls.back]);
  const forwardPressed = useKeyboardControls((state) => state[Controls.forward]);

  const jump = () => {
    if (isOnFloor.current) {
      cube.current.applyImpulse({ x: 0, y: 5, z: 0 }, true);
      isOnFloor.current = false;
    }
  };

  const handleMovement = () => {
    if (!isOnFloor.current) return;

    const impulse = new THREE.Vector3();
    if (rightPressed) impulse.x += 0.1;
    if (leftPressed) impulse.x -= 0.1;
    if (forwardPressed) impulse.z -= 0.1;
    if (backPressed) impulse.z += 0.1;

    if (impulse.lengthSq() > 0) {
      cube.current.applyImpulse(impulse, true);
    }
  };

  useFrame((_state, delta) => {
    if (!start) return;

    handleMovement();
    if (jumpPressed) jump();

    const curRotation = new THREE.Quaternion().copy(kicker.current.rotation());
    const incrementRotation = new THREE.Quaternion().setFromAxisAngle(
      new THREE.Vector3(0, 1, 0),
      delta * 2
    );
    curRotation.multiply(incrementRotation);
    kicker.current.setNextKinematicRotation(curRotation);
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[-10, 10, 0]} intensity={0.4} />
      <OrbitControls />

      <RigidBody
        position={[-2.5, 1, 0]}
        ref={cube}
        colliders="cuboid"
        onCollisionEnter={({ other }) => {
          if (other && other.name === "floor") {
            isOnFloor.current = true;
          }
        }}
      >
        <Box
          args={[1, 1, 1]}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          onClick={() => setStart(true)}
        >
          <meshStandardMaterial color={hover ? "hotpink" : "royalblue"} />
        </Box>
      </RigidBody>

      <RigidBody type="kinematicPosition" position={[0, 0.75, 0]} ref={kicker}>
        <group position={[2.5, 0, 0]}>
          <Box args={[5, 0.5, 0.5]}>
            <meshStandardMaterial color="peachpuff" />
          </Box>
        </group>
      </RigidBody>

      <RigidBody type="fixed" name="floor" colliders="cuboid">
        <Box args={[10, 1, 10]} position={[0, -0.5, 0]}>
          <meshStandardMaterial color="springgreen" />
        </Box>
      </RigidBody>
    </>
  );
};
