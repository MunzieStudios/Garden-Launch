'use client'

import { useState, useEffect, useRef } from "react";

const frames = Array.from({ length: 12 }, (_, i) => `/assets/animation/frame${i + 1}.png`); // Ensure this stays the same

const CharacterAnimation = ({ style }) => {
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

      setCurrentFrame((prevFrame) => {
        const nextFrame = (prevFrame + 1) % frames.length; // Loop safely within bounds
        return nextFrame;
      });

      if (frameIndex >= frames.length - 1) {
        clearInterval(intervalRef.current);
        setTimeout(() => {
          setIsAnimating(false);
          setCurrentFrame(0); // Reset to first frame
        }, animationSpeed);
      }
    }, animationSpeed);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === " ") {
        startAnimation();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div style={{ position: "absolute", zIndex: 100, ...style }}>
      <img
        src={frames[currentFrame] || frames[0]} // Prevent src from being undefined
        alt="Character Animation"
        style={{
          width: "50%",
          height: "50%",
          display: "block",
        }}
      />
    </div>
  );
};

export default CharacterAnimation;
