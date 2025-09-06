import React, { useState } from "react";
import "./imc.css"; // Asegúrate de crear este archivo para estilos personalizados

const IMCForm = () => {
    const [peso, setPeso] = useState("");
    const [altura, setAltura] = useState("");
    const [resultado, setResultado] = useState(null);

    const calcularIMC = (e) => {
        e.preventDefault();
        if (!peso || !altura) return;

        const alturaMetros = altura / 100;
        const imc = peso / (alturaMetros * alturaMetros);
        setResultado(imc.toFixed(2));
    };

    return (
        <div className="imc-container">
            <h2>Calculadora de IMC</h2>
            <form className="imc-form" onSubmit={calcularIMC}>
                <div className="form-group">
                    <label htmlFor="peso">Peso (kg):</label>
                    <input
                        type="number"
                        id="peso"
                        value={peso}
                        onChange={(e) => setPeso(e.target.value)}
                        min="1"
                        required
                        placeholder="Ej: 70"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="altura">Altura (cm):</label>
                    <input
                        type="number"
                        id="altura"
                        value={altura}
                        onChange={(e) => setAltura(e.target.value)}
                        min="50"
                        required
                        placeholder="Ej: 170"
                    />
                </div>
                <button type="submit" className="btn-primary">
                    Calcular IMC
                </button>
            </form>
            {resultado && (
                <div className="imc-resultado">
                    <p>Tu IMC es: <strong>{resultado}</strong></p>
                </div>
            )}
        </div>
    );
};

export default IMCForm;