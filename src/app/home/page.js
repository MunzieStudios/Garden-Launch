'use client';

import Navbar from '@/components/Navbar';

import Image from 'next/image';

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at top left, #3a3dff 0%, #1e2a78 60%, #0a0a23 100%)',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: 'Inter, Segoe UI, Arial, sans-serif',
    }}>
      <Navbar />
      {/* Hero Section */}
      <section style={{
        width: '100%',
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '64px',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Left: Spaceship and Planets */}
        <div style={{ position: 'relative', minWidth: '340px', minHeight: '340px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Image src="/Assets/Animation/frame1.png" alt="Spaceship" width={180} height={180} style={{ filter: 'drop-shadow(0 0 32px #00fff7)' }} />
          <Image src="/Planet.png" alt="Planet 1" width={100} height={100} style={{ position: 'absolute', left: '0px', top: '180px', filter: 'drop-shadow(0 0 24px #ff00cc)' }} />
          <Image src="/Planet2.png" alt="Planet 2" width={80} height={80} style={{ position: 'absolute', left: '220px', top: '40px', filter: 'drop-shadow(0 0 24px #00fff7)' }} />
        </div>
        {/* Center: Hero Content */}
        <div style={{
          background: 'rgba(255,255,255,0.08)',
          borderRadius: '32px',
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.18)',
          padding: '48px 40px',
          textAlign: 'center',
          maxWidth: '480px',
        }}>
          <h1 style={{
            fontSize: '3.2rem',
            fontWeight: 800,
            marginBottom: '24px',
            color: '#ffffffff',
            letterSpacing: '2px',
          }}>
            Explore Space with Munzie
          </h1>
          <p style={{
            fontSize: '1.3rem',
            color: '#fff',
            marginBottom: '32px',
            textShadow: '0 0 8px #3a3dff',
          }}>
            Discover planets, dig for treasures, and blast off with Munzie in a vibrant cartoon universe!
          </p>
          <a href="/game" style={{
            display: 'inline-block',
            padding: '18px 48px',
            fontSize: '1.2rem',
            fontWeight: 700,
            color: '#fff',
            background: 'linear-gradient(90deg, #3a3dff 0%, #0756f3ff 100%)',
            border: 'none',
            borderRadius: '16px',
            boxShadow: '0 0 24px #36a9a535',
            textDecoration: 'none',
            transition: 'transform 0.2s',
          }}>Start Adventure</a>
        </div>
      </section>
      {/* Optional: Add animated stars background */}
      {/* Optional: Add subtle animated stars background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'url(https://www.transparenttextures.com/patterns/stardust.png)',
        opacity: 0.10,
        zIndex: 0,
      }} />
    </div>
  );
}
