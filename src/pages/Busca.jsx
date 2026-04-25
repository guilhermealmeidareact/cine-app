import { useState } from 'react'
import Card from '../components/Card'
import Loading from '../components/Loading'
import styles from './Busca.module.css'

const API_KEY = "63e3596af3c34524da905ed0d565e65f"

function Busca() {
    const [termo, setTermo] = useState('')
    const [filmes, setFilmes] = useState([])
    const [loading, setLoading] = useState(false)
    const [buscou, setBuscou] = useState(false)

    async function buscar() {
        if (termo === '') return
        setLoading(true)
        const resposta = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${termo}&language=pt-BR`)
        const dados = await resposta.json()
        setFilmes(dados.results)
        setLoading(false)
        setBuscou(true)
    }

    return (
        <div className={styles.container}>
            <h2 className={styles.titulo}>🔍 Buscar Filmes</h2>
            <div className={styles.buscaBox}>
                <input
                    className={styles.input}
                    type="text"
                    placeholder="Digite o nome do filme..."
                    value={termo}
                    onChange={e => setTermo(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && buscar()}
                />
                <button className={styles.botao} onClick={buscar}>Buscar</button>
            </div>

            {loading && <Loading />}

            {!loading && buscou && filmes.length === 0 && (
                <p className={styles.vazio}>Nenhum filme encontrado.</p>
            )}

            <div className={styles.grid}>
                {filmes.map(filme => (
                    <Card key={filme.id} filme={filme} />
                ))}
            </div>
        </div>
    )
}

export default Busca;