import { NavLink } from "react-router-dom";

export default function Nav() {
    return (
        <header className="border-bottom sticky-top bg-dark">
            <nav className="navbar navbar-expand-lg navbar-dark container">
                <span className="navbar-brand fw-bold">JOHN DOE</span>
                <button className="navbar-toggler" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#mainNav">
                    <span className="navbar-toggler-icon"></span>    
                </button>
                <div id="mainNav" className="collapse navbar-collapse">
                    <ul className="navbar-nav ms-auto text-uppercase">
                        <li className="nav-item"><NavLink end to="/" className="nav-link px-3">Home</NavLink></li>
                        <li className="nav-item"><NavLink end to="/services" className="nav-link px-3">Services</NavLink></li>
                        <li className="nav-item"><NavLink end to="/portfolio" className="nav-link px-3">Portfolio</NavLink></li>
                        <li className="nav-item"><NavLink end to="/contact" className="nav-link px-3">Contact</NavLink></li>
                        <li className="nav-item"><NavLink end to="/mentions-legales" className="nav-link px-3">Mentions légales</NavLink></li>
                    </ul>                
                </div> 
            </nav>
        </header>
    );
}