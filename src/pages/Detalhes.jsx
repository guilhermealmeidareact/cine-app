import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Loading from '../components/Loading'
import styles from './Detalhes.module.css'

const API_KEY = "63e3596af3c34524da905ed0d565e65f"

function Detalhes() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [filme, setFilme] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function buscar() {
            const resposta = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=pt-BR`)
            const dados = await resposta.json()
            setFilme(dados)
            setLoading(false)
        }
        buscar()
    }, [id])

    if (loading) return <Loading />

    return (
        <div className={styles.container}>
            <button className={styles.voltar} onClick={() => navigate(-1)}>
                ← Voltar
            </button>
            <div className={styles.conteudo}>
                <img
                    className={styles.poster}
                    src={`https://image.tmdb.org/t/p/w500${filme.poster_path}`}
                    alt={filme.title}
                />
                <div className={styles.info}>
                    <h1>{filme.title}</h1>
                    <p className={styles.tagline}>{filme.tagline}</p>
                    <div className={styles.meta}>
                        <span>⭐ {filme.vote_average.toFixed(1)}</span>
                        <span>📅 {filme.release_date?.split("-")[0]}</span>
                        <span>⏱ {filme.runtime} min</span>
                    </div>
                    <p className={styles.overview}>{filme.overview}</p>
                    <div className={styles.generos}>
                        {filme.genres?.map(g => (
                            <span key={g.id} className={styles.genero}>{g.name}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Detalhes;