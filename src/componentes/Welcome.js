import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Welcome.css';

function Welcome() {
    const navigate = useNavigate();

    return (
        <div className="welcome-container">
            <div className="welcome-hero">
                <h1>¡Bienvenido a TuDietista!</h1>
                <p>
                    Descubre cómo una alimentación saludable puede transformar tu vida.<br />
                    Encuentra consejos, inspiración y recursos para cuidar tu bienestar cada día.
                </p>
                <button className="welcome-btn" onClick={() => navigate('/consejos')}>
                    Ver Consejos Saludables
                </button>
                <button className="welcome-btn imc-btn" onClick={() => navigate('/Imc')}>
                        Calcular IMC
                </button>
            </div>
            <div className="welcome-highlights">
                <div className="highlight">
                    <span role="img" aria-label="fruta" className="highlight-icon">🍎</span>
                    <h3>Come variado</h3>
                    <p>Incluye frutas, verduras, cereales integrales y proteínas en tu dieta diaria.</p>
                </div>
                <div className="highlight">
                    <span role="img" aria-label="agua" className="highlight-icon">💧</span>
                    <h3>Hidrátate</h3>
                    <p>Beber suficiente agua es clave para tu salud y energía.</p>
                </div>
                <div className="highlight">
                    <span role="img" aria-label="ejercicio" className="highlight-icon">🏃‍♂️</span>
                    <h3>Muévete</h3>
                    <p>Combina una buena alimentación con actividad física regular.</p>
                </div>
            </div>
        </div>
    );
}

export default Welcome;