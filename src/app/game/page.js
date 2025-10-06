'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import CharacterAnimation from "../../components/CharacterAnimation"
import StatusBar from '@/components/StatusBar';
import Dashboard from '@/components/Dashboard';

export default function Game() {
  // Horizontal position and direction
  const [position, setPosition] = useState(200); // X position
  const [direction, setDirection] = useState('right');
  
  // Jump state & jump Y offset
  const [isJumping, setIsJumping] = useState(false);
  const [yPosition, setYPosition] = useState(0); // vertical offset during jump
  
  // Vertical position state for up/down movement
  const [verticalPos, setVerticalPos] = useState(0);

  const speed = 20;
  const groundLevelPx = 100; // Distance from bottom of screen to character base

  // Dynamic bounds
  const rightBound = typeof window !== 'undefined' ? window.innerWidth - 200 : 1000;
  const maxVerticalUp = typeof window !== 'undefined' ? window.innerHeight - groundLevelPx - 200 : 500;
  const leftBound = 0;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setPosition((prev) => {
          if (prev > leftBound) {
            setDirection('left');
            return prev - speed;
          }
          return prev;
        });
      } else if (e.key === 'ArrowRight') {
        setPosition((prev) => {
          if (prev < rightBound) {
            setDirection('right');
            return prev + speed;
          }
          return prev;
        });
      } else if (e.key === 'ArrowUp') {
        if (!isJumping) {
          setVerticalPos((prev) => {
            const newPos = prev + speed;
            return newPos < maxVerticalUp ? newPos : maxVerticalUp;
          });
        }
      } else if (e.key === 'ArrowDown') {
        if (!isJumping) {
          setVerticalPos((prev) => {
            const newPos = prev - speed;
            return newPos >= 0 ? newPos : 0;
          });
        }
      } else if (e.key === ' ') {
        if (!isJumping) {
          setIsJumping(true);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isJumping, maxVerticalUp]);

  // Jumping logic
  useEffect(() => {
    if (isJumping) {
      let jumpHeight = 0;
      const jumpInterval = setInterval(() => {
        jumpHeight += 50;
        setYPosition(jumpHeight);

        if (jumpHeight >= 100) {
          clearInterval(jumpInterval);

          const fallInterval = setInterval(() => {
            jumpHeight -= 50;
            setYPosition(jumpHeight);

            if (jumpHeight <= 0) {
              clearInterval(fallInterval);
              setIsJumping(false);
              setYPosition(0);
            }
          }, 100);
        }
      }, 100);
    }
  }, [isJumping]);

  return (
    <div
      className="tile-background"
      style={{
        height: '100vh',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <h1 style={{ color: 'white', textAlign: 'center', paddingTop: '20px' }}>Tomato Character Game</h1>

      <CharacterAnimation
        style={{
          position: 'absolute',
          left: `${position}px`,
          bottom: `${groundLevelPx + verticalPos + yPosition}px`,
          transform: direction === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
          transformOrigin: 'center',
          transition: 'transform 0.1s, bottom 0.1s, left 0.1s',
        }}
      />

      <StatusBar />
      <Dashboard />
    </div>
  );
}
