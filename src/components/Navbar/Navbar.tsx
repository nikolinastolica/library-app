import { Link } from 'react-router-dom'
import libraryLogo from '../../assets/library-logo.png'
import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.brand}>
        <img src={libraryLogo} alt="Library logo" className={styles.logo} />
        <div className={styles.textGroup}>
          <span className={styles.title}>Library App</span>
          <span className={styles.tagline}>Find your next book</span>
        </div>
      </Link>
    </header>
  )
}
