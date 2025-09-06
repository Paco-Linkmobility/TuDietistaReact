import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';  // Importa Routes desde react-router-dom
import './App.css';
import Navbar from './componentes/Navbar';
import Footer from './componentes/Footer';
import Welcome from './componentes/Welcome';
import Consejos from './componentes/Consejos';

function App() {
    return (
        <Router>
            <div className="App">
                {/* Fuentes de Google */}
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" />
                <link href="https://fonts.googleapis.com/css2?family=Exo+2:wght@300&display=swap" rel="stylesheet" />

                {/* Navbar siempre visible */}
                <Navbar />

                {/* Rutas */}
                <Routes>  {/* Envuelve las rutas en <Routes> */}
                    <Route path="/" element={<Welcome />} />
                    <Route path="/consejos" element={<Consejos />} />
                    {/* Agrega más rutas aquí si es necesario */}
                </Routes>

                {/* Footer siempre visible */}
                <Footer />
            </div>
        </Router>
    );
}

export default App;

