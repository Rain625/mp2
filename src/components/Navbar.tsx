import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar: React.FC = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          Pokemon App
        </Link>
        <div className={styles.links}>
          <Link to="/" className={styles.link}>
            List View
          </Link>
          <Link to="/gallery" className={styles.link}>
            Gallery View
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

