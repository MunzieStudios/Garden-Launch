'use client'

import Image from "next/image";
const StatusBar = () => {
 

  return (
    <div className="status-bar">
        <div className="wrapper">
            <div className="box">
                <Image src="/Planet.png" width="50" height="50" alt="Planet-icon"/>
            </div>
            <div className="box">
                <Image src="/Planet2.png" width="50" height="50" alt="Planet-icon"/>
            </div>
            <div className="box">
                <Image src="/heart.png" width="50" height="50" alt="Planet-icon"/>
            </div>
            <div className="box">
                <Image src="/Planet.png" width="50" height="50" alt="Planet-icon"/>
            </div>
        </div>
    </div>
  );
};

export default StatusBar;
