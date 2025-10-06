import React from 'react';
import styles from './Navbar.module.scss';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <ul>
        <li>
            Home
        </li>
        <li>
            Dashboard
        </li>
        <li>
            About
        </li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}
