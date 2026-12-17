// Página que muestra las recetas de una categoría específica.

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PorCategoria } from "../api.js";
import RecipeCard from "../components/RecipeCard.jsx";
import Feedback from "../components/Feedback.jsx";

export default function CategoryMeals() {
  const { category } = useParams();
  const [meals, setMeals] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    PorCategoria(category, controller.signal).then(data => {
      setMeals(data); setStatus("success");
    }).catch(err => {
      if (err.name !== "AbortError") { setError(err.message); setStatus("error"); }
    });
    return () => controller.abort();
  }, [category]);

  return <>
    <div className="back-row"><Link to="/categorias">← Todas las categorías</Link></div>
    <section className="page-banner"><p className="eyebrow">CATEGORÍA</p><h1>{category}</h1><p>Recetas disponibles en esta categoría.</p></section>
    <section className="section">
      <Feedback status={status} error={error} onRetry={() => window.location.reload()} />
      {status === "success" && <div className="recipe-grid">{meals.map(meal => <RecipeCard key={meal.idMeal} meal={meal} />)}</div>}
      {status === "success" && meals.length === 0 && <p className="empty">No hay recetas disponibles en esta categoría.</p>}
    </section>
  </>;
}