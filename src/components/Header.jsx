import { Link } from 'react-router-dom'
import styles from './Header.module.css'

function Header() {
    return (
        <header className={styles.header}>
            <Link to="/" className={styles.logo}>🎬 CineApp</Link>
            <nav>
                <Link to="/">Início</Link>
                <Link to="/busca">Buscar</Link>
            </nav>
        </header>
    )
}

export default Header;