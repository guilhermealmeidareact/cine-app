import { useState, useEffect } from 'react'
import Card from '../components/Card'
import Loading from '../components/Loading'
import styles from './Home.module.css'

const API_KEY = "63e3596af3c34524da905ed0d565e65f"

function Home() {
    const [filmes, setFilmes] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function buscar() {
        const resposta = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=pt-BR`)
        const dados = await resposta.json()
        setFilmes(dados.results)
        setLoading(false)
    }
        buscar()
    }, [])

    if (loading) return <Loading />

    return (
        <div className={styles.container}>
            <h2 className={styles.titulo}>🔥 Filmes Populares</h2>
            <div className={styles.grid}>
                {filmes.map(filme => (
                    <Card key={filme.id} filme={filme} />
                ))}
            </div>
        </div>
    )
}

export default Home;