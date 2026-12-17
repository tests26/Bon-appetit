import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return <div className="app">
    <a className="skip-link" href="#main">Saltar al contenido</a>
    <header className="header">
      <div className="header-inner">
        <NavLink to="/" className="brand" aria-label="VerdeMesa, inicio">
          <span className="brand-icon" aria-hidden="true">✿</span>
          <span>VerdeMesa</span>
        </NavLink>
        <nav aria-label="Navegación principal">
          <NavLink to="/" end>Descubrir</NavLink>
          <NavLink to="/categorias">Categorías</NavLink>
        </nav>
      </div>
    </header>
    <main id="main" className="main" tabIndex="-1"><Outlet /></main>
    <footer className="footer">VerdeMesa · Recetas para inspirar tu cocina · Datos de TheMealDB</footer>
  </div>;
}