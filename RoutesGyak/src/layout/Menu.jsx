import { NavLink } from "react-router-dom"
import 'bootstrap/dist/css/bootstrap.css'

export default function Menu(){
    return(
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item"><NavLink to="/" className="nav-link">Home Page</NavLink></li>
                <li className="nav-item"><NavLink to="/about" className="nav-link">About Us</NavLink></li>
                <li className="nav-item"><NavLink to="/contact" className="nav-link">Contact</NavLink></li>
            </ul>
        </nav>
    )
}