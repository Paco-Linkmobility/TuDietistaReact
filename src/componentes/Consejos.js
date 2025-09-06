import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Consejos.css';

const consejos = [
    {
        icon: "🥦",
        titulo: "Incluye verduras en cada comida",
        texto: "Las verduras aportan fibra, vitaminas y minerales esenciales. Intenta que la mitad de tu plato sean vegetales variados."
    },
    {
        icon: "💧",
        titulo: "Bebe suficiente agua",
        texto: "Mantente hidratado a lo largo del día. El agua es fundamental para el funcionamiento de tu organismo."
    },
    {
        icon: "🍞",
        titulo: "Elige cereales integrales",
        texto: "Prefiere pan, arroz y pasta integrales para aumentar tu consumo de fibra y sentirte saciado por más tiempo."
    },
    {
        icon: "🍎",
        titulo: "Come fruta a diario",
        texto: "La fruta es una fuente natural de energía, vitaminas y antioxidantes. ¡Inclúyela en tus snacks!"
    },
    {
        icon: "🥚",
        titulo: "Incluye proteínas saludables",
        texto: "Combina fuentes de proteína como legumbres, pescado, huevos y frutos secos para una dieta equilibrada."
    },
    {
        icon: "🚶‍♀️",
        titulo: "Mantente activo",
        texto: "Camina, haz ejercicio o baila. El movimiento es clave para tu salud física y mental."
    }
];

function Consejos() {
    const navigate = useNavigate();

    return (
        <div className="consejos-container">
            <h2 className="consejos-title">Consejos para una vida saludable</h2>
            <div className="consejos-list">
                {consejos.map((c, idx) => (
                    <div className="consejo-card" key={idx}>
                        <span className="consejo-icon" role="img" aria-label="icono">{c.icon}</span>
                        <h3>{c.titulo}</h3>
                        <p>{c.texto}</p>
                    </div>
                ))}
            </div>
            <button className="consejos-btn" onClick={() => navigate('/')}>
                Volver al inicio
            </button>
        </div>
    );
}

export default Consejos;