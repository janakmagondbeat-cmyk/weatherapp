import { NavLink } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="navbar" aria-label="Main navigation">
            <NavLink className="navbar-brand" to="/" end>Weather App</NavLink>
            <div className="navbar-links">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/contact">Contact Us</NavLink>
            </div>
        </nav>
    );
}
