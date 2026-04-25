import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Busca from './pages/Busca'
import Detalhes from './pages/Detalhes'

function App() {
    return (
        <div>
            <Header />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/busca" element={<Busca />} />
                    <Route path="/filme/:id" element={<Detalhes />} />
                </Routes>
            </main>
        </div>
    )
}

export default App;