import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <header className={styles.wrap}>
      <nav className={styles.nav}>
        <NavLink to="/" className={({ isActive }) => (isActive ? styles.active : "")}>Home</NavLink>
        <NavLink to="/gallery" className={({ isActive }) => (isActive ? styles.active : "")}>Gallery</NavLink>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? styles.active : "")}>Contact</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
