'use client';

import Image from 'next/image';

export default function Space() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at top left, #3a3dff 0%, #1e2a78 60%, #0a0a23 100%)',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: 'Inter, Segoe UI, Arial, sans-serif',
      color: '#fff',
    }}>
      {/* Modern Hero Section */}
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
        {/* Left: Big Tomato Character with Jetpack */}
        <div style={{ position: 'relative', minWidth: '340px', minHeight: '340px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Image src="/TomatoCharacterJetpack.png" alt="Tomato Jetpack" width={220} height={220} style={{ filter: 'drop-shadow(0 0 32px #00fff7)' }} />
          <Image src="/heart.png" alt="Heart" width={60} height={60} style={{ position: 'absolute', top: '30px', left: '0px', filter: 'drop-shadow(0 0 12px #ff00cc)' }} />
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
            color: '#3a3dff',
            letterSpacing: '2px',
            textShadow: '0 2px 24px #fff',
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
            background: 'linear-gradient(90deg, #3a3dff 0%, #00fff7 100%)',
            border: 'none',
            borderRadius: '16px',
            boxShadow: '0 0 24px #00fff7',
            textDecoration: 'none',
            transition: 'transform 0.2s',
          }}>Start Adventure</a>
        </div>
        {/* Right: Planets and Galaxy */}
        <div style={{ position: 'relative', minWidth: '340px', minHeight: '340px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Image src="/Planet.png" alt="Planet" width={120} height={120} style={{ position: 'absolute', top: '40px', left: '40px', filter: 'drop-shadow(0 0 24px #00fff7)' }} />
          <Image src="/Planet2.png" alt="Planet 2" width={100} height={100} style={{ position: 'absolute', bottom: '40px', right: '40px', filter: 'drop-shadow(0 0 24px #ff00cc)' }} />
          <Image src="/Galaxy.png" alt="Galaxy" width={120} height={120} style={{ position: 'absolute', top: '120px', right: '0px', filter: 'drop-shadow(0 0 24px #fff)' }} />
        </div>
      </section>
      {/* Cartoon Dirt Tiles - Modernized */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '32px',
        margin: '48px 0',
      }}>
        <Image src="/DirtTile.jpg" alt="Dirt Tile" width={100} height={100} style={{ borderRadius: '24px', border: '4px solid #fff', boxShadow: '0 0 24px #a0522d' }} />
        <Image src="/newDirt.png" alt="New Dirt" width={100} height={100} style={{ borderRadius: '24px', border: '4px solid #fff', boxShadow: '0 0 24px #a0522d' }} />
      </div>
      {/* Decorative floating assets */}
      <Image src="/window.svg" alt="Window" width={60} height={60} style={{ position: 'absolute', bottom: '40px', right: '80px', filter: 'drop-shadow(0 0 12px #00fff7)' }} />
    </div>
  );
}

