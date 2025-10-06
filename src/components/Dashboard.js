'use client'

import { useState } from "react";

import Image from "next/image";
const Dashboard = () => {
 const [isExpanded, setIsExpanded] = useState(false);

 const toggle = () => {
    setIsExpanded(prev => !prev);
 };

  return (
    <div className={`dashboard-menu ${isExpanded ? 'expanded' : ''}`}>
        <h1 onClick={toggle} style={{cursor: 'pointer'}}>Menu</h1>
    </div>
  );
};

export default Dashboard;
