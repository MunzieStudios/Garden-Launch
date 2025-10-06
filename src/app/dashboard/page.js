'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useEffect } from 'react';

export default function Dashboard() {
  const router = useRouter();

  const handleLaunchClick = () => {
    router.push('/game');
  }

  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .dashboard {
        display: flex;
        height: 100vh;
        background-color: #180F1A; /* dark navy-black background */
        color: #F0E9F4; /* off-white text for readability */
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      }

      .leftSide {
        width: 250px;
        height: 100%;
        background-color: #93613C; /* warm brown sidebar */
        display: flex;
        flex-direction: column;
        align-items: center;
        padding-top: 20px;
        color: #F0E9F4;
        box-shadow: 4px 0 8px rgba(0,0,0,0.7);
      }

      .navItem {
        width: 100%;
        display: flex;
        align-items: center;
        padding: 15px 20px;
        margin-bottom: 10px;
        cursor: pointer;
        color: #F0E9F4;
        font-weight: 600;
        border-left: 4px solid transparent;
        transition: background-color 0.3s, border-left-color 0.3s, color 0.3s;
      }

      .navItem span {
        margin-left: 10px;
      }

      .navItem:hover {
        background-color: #FB5934; /* vibrant orange highlight */
        border-left-color: #86E05E; /* bright green border */
        color: #180F1A; /* dark text on orange bg */
      }

      .mainContent {
        flex: 1;
        padding: 30px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        background-color: #1F1522; /* very dark purple-ish for content */
        border-radius: 8px;
        box-shadow: 0 0 15px rgba(251, 89, 52, 0.3); /* soft orange glow */
        color: #F0E9F4;
      }

      .topPlanets h2 {
        color: #FF6FD2; /* pink header */
        margin-bottom: 15px;
        font-weight: 700;
      }

      .planetsGrid {
        display: flex;
        gap: 20px;
        margin-top: 10px;
      }

      .planetBox {
        flex: 1;
        background-color: #2C2133; /* muted purple/dark bg */
        padding: 20px;
        text-align: center;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(251, 89, 52, 0.4);
        color: #FB5934;
        font-weight: 700;
        font-size: 1.1rem;
        user-select: none;
        transition: background-color 0.3s;
      }

      .planetBox:hover {
        background-color: #FF6FD2;
        color: #180F1A;
        cursor: pointer;
      }

      .research {
        background-color: #2C2133; /* consistent with planetBox */
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(251, 89, 52, 0.4);
        color: #F0E9F4;
      }

      .research h3 {
        color: #FF6FD2;
        margin-bottom: 20px;
        font-weight: 700;
      }

      .researchRow {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 15px;
        border-bottom: 1px solid #86E05E; /* green accent border */
        padding-bottom: 10px;
        font-weight: 600;
        color: #F0E9F4;
      }

      .researchRow:last-child {
        border-bottom: none;
      }

      .researchRow span {
        margin-left: 10px;
      }

      .researchRow img {
        width: 30px;
        height: 30px;
        filter: drop-shadow(0 0 2px #FF6FD2);
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="dashboard">
      <div className="leftSide">
        <div className="navItem">
          <Image src="/home-icon.png" alt="Home Icon" width={30} height={30} />
          <span>Home</span>
        </div>
        <div className="navItem" onClick={handleLaunchClick}>
          <Image src="/spaceship-icon.png" alt="Launch Icon" width={30} height={30} />
          <span>Launch</span>
        </div>
        <div className="navItem">
          <Image src="/flask-icon.png" alt="Lab Icon" width={30} height={30} />
          <span>Lab</span>
        </div>
      </div>

      <div className="mainContent">
        <div className="topPlanets">
          <h2>Top Planets</h2>
          <div className="planetsGrid">
            <div className="planetBox">Zyphoria</div>
            <div className="planetBox">Xenon</div>
            <div className="planetBox">Vortan</div>
          </div>
        </div>

        <div className="research">
          <h3>Research</h3>
          <div className="researchRow">
            <Image src="/Galaxy.png" alt="Science Icon" width={30} height={30} />
            <span>Quantum Chemistry</span>
            <span>1500 Zorums</span>
          </div>
          <div className="researchRow">
            <Image src="/Planet.png" alt="Science Icon" width={30} height={30} />
            <span>Dark Matter Exploration</span>
            <span>5000 Zorums</span>
          </div>
          <div className="researchRow">
            <Image src="/Planet2.png" alt="Science Icon" width={30} height={30} />
            <span>Bioenergy Synthesis</span>
            <span>2000 Zorums</span>
          </div>
        </div>
      </div>
    </div>
  );
}
