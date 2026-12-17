import { NavLink, Outlet } from "react-router-dom";

//Muestra plantilla de la app, navegación y footer
export default function Layout() {
  return <div className="app">
    <a className="skip-link" href="#main">Saltar contenido</a>
    <header className="header">
      <div className="header-inner">
        <NavLink to="/" className="brand" aria-label="Bon appetit, inicio">
          <span className="brand-icon" aria-hidden="true">✿</span>
          <span>Bon appétit <br></br>Recetario digital</span>
        </NavLink>
        <nav aria-label="Navegación principal">
          <NavLink to="/" end>Recetas</NavLink>
          <NavLink to="/categorias">Categorías</NavLink>
        </nav>
      </div>
    </header>
    <main id="main" className="main" tabIndex="-1"><Outlet /></main>
    <footer className="footer">Bon appétit · Recetas · Datos de TheMealDB</footer>
  </div>;
}