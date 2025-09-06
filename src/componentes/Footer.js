import React from 'react';
import { NavLink } from 'react-router-dom';
import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <ul className="footer-links">
                <li>
                    <NavLink to="/" end>
                        Inicio
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/consejos">
                        Consejos
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/contacto">
                        Contacto
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/sobre-nosotros">
                        Sobre Nosotros
                    </NavLink>
                </li>
            </ul>
            <div className="footer-copy">
                © {new Date().getFullYear()} TuDietista. Todos los derechos reservados. 🥦❤️
            </div>
        </footer>
    );
}

export default Footer;