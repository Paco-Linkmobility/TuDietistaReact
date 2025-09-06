import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <span role="img" aria-label="logo">🥗</span> TuDietista
            </div>
            <ul className="navbar-links">
                <li>
                    <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>
                        Inicio
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/consejos" className={({ isActive }) => isActive ? "active" : ""}>
                        Consejos
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;