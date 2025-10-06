'use client'

import { useState, useEffect, useRef } from "react";

const CharacterAnimation = ({ style }) => { // Accept style as a prop
  const frames = [];
  for (let i = 1; i <= 12; i++) {
    frames.push(`/assets/animation/frame000${i}.png`);
  }

  const [currentFrame, setCurrentFrame] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const animationSpeed = 100;
  const intervalRef = useRef(null);

  const startAnimation = () => {
    if (isAnimating) return;

    setIsAnimating(true);
    let frameIndex = 0;

    intervalRef.current = setInterval(() => {
      frameIndex++;
      setCurrentFrame(frameIndex);

      if (frameIndex >= frames.length - 1) {
        clearInterval(intervalRef.current);
        setTimeout(() => setIsAnimating(false), animationSpeed);
      }
    }, animationSpeed);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") {
        startAnimation();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div style={{ position: "absolute", zIndex: 10, ...style }}> {/* Apply the style here */}
      <img
        src={frames[currentFrame]}
        alt="Character Animation"
        style={{ width: "100px", height: "100px" }}
      />
    </div>
  );
};

export default CharacterAnimation;
