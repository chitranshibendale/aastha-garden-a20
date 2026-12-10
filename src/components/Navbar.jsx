import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <NavLink to="/" className="brand" aria-label="Aastha Garden A20 – home">
          <span className="monogram">A20</span>
          <span className="brand-name">Aastha Garden</span>
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/info">Instructions</NavLink>
        </nav>
      </div>
    </header>
  )
}
