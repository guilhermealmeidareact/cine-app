import { useNavigate } from 'react-router-dom'
import styles from './Card.module.css'

function Card({ filme }) {
    const navigate = useNavigate()

    const poster = filme.poster_path
        ? `https://image.tmdb.org/t/p/w500${filme.poster_path}`
        : "https://via.placeholder.com/500x750?text=Sem+Poster"

    const ano = filme.release_date
        ? filme.release_date.split("-")[0]
        : "Ano desconhecido"

    return (
        <div className={styles.card} onClick={() => navigate(`/filme/${filme.id}`)}>
            <img className={styles.poster} src={poster} alt={filme.title} />
            <div className={styles.info}>
                <h3 className={styles.titulo}>{filme.title}</h3>
                <span className={styles.ano}>{ano}</span>
                <span className={styles.nota}>⭐ {filme.vote_average.toFixed(1)}</span>
            </div>
        </div>
    )
}

export default Card;