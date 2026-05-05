import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        Park<span>System</span>
      </div>
      <ul className={styles.links}>
        <li>
          <NavLink to="/cadastro" className={({ isActive }) => isActive ? styles.active : ''}>
            Cadastrar
          </NavLink>
        </li>
        <li>
          <NavLink to="/vagas" className={({ isActive }) => isActive ? styles.active : ''}>
            Vagas
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
