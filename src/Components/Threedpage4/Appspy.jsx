import React, { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { KeyboardControls } from "@react-three/drei";
import { Physics } from "@react-three/rapier";
import ThreeDPage from "./Threedpage4";
import './Threedpage4.css';

export const Controls = {
  forward: "forward",
  back: "back",
  left: "left",
  right: "right",
  jump: "jump",
};

function Appspy() {
  const map = useMemo(
    () => [
      { name: Controls.forward, keys: ["ArrowUp", "KeyW"] },
      { name: Controls.back, keys: ["ArrowDown", "KeyS"] },
      { name: Controls.left, keys: ["ArrowLeft", "KeyA"] },
      { name: Controls.right, keys: ["ArrowRight", "KeyD"] },
      { name: Controls.jump, keys: ["Space"] },
    ],
    []
  );

  return (
    <div className="app-container">
      <header className="header">Rapier Physics Engine</header>
      <div className="user-guide">
        <h2>How to Play</h2>
        <ul>
          <li>Use <strong>W</strong> or <strong>Arrow Up</strong> to move forward.</li>
          <li>Use <strong>S</strong> or <strong>Arrow Down</strong> to move backward.</li>
          <li>Use <strong>A</strong> or <strong>Arrow Left</strong> to move left.</li>
          <li>Use <strong>D</strong> or <strong>Arrow Right</strong> to move right.</li>
          <li>Press <strong>Space</strong> to jump.</li>
          <li>Click the cube to start the simulation.</li>
        </ul>
      </div>
      <div className="canvas-container">
        <KeyboardControls map={map}>
          <Canvas shadows camera={{ position: [10, 10, 10], fov: 30 }}>
            <color attach="background" args={["#ececec"]} />
            <Suspense fallback={<div>Loading...</div>}>
              <Physics debug>
                <ThreeDPage />
              </Physics>
            </Suspense>
          </Canvas>
        </KeyboardControls>
      </div>
    </div>
  );
}

export default Appspy;
