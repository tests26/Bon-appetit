import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMealById } from "../api.js";
import Feedback from "../components/Feedback.jsx";

export default function RecipeDetail() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    getMealById(id, controller.signal).then(items => {
      if (!items.length) throw new Error("No encontramos esa receta.");
      setMeal(items[0]); setStatus("success");
    }).catch(err => {
      if (err.name !== "AbortError") { setError(err.message); setStatus("error"); }
    });
    return () => controller.abort();
  }, [id]);

  const ingredients = meal ? Array.from({ length: 20 }, (_, index) => ({
    name: meal[`strIngredient${index + 1}`],
    measure: meal[`strMeasure${index + 1}`]
  })).filter(item => item.name && item.name.trim()) : [];

  return <>
    <div className="back-row"><Link to="/">← Volver a descubrir recetas</Link></div>
    <Feedback status={status} error={error} onRetry={() => window.location.reload()} />
    {status === "success" && meal && <article className="detail">
      <div className="detail-top">
        <img className="detail-image" src={meal.strMealThumb} alt={`Platillo terminado: ${meal.strMeal}`} />
        <div className="detail-summary"><p className="eyebrow">{meal.strArea || "RECETA"} · {meal.strCategory}</p><h1>{meal.strMeal}</h1><p>Prepara este platillo siguiendo los ingredientes y las instrucciones.</p>
          {meal.strYoutube && <a className="btn video-btn" href={meal.strYoutube} target="_blank" rel="noreferrer">Ver video de preparación ↗</a>}
        </div>
      </div>
      <div className="detail-columns">
        <section><h2>Ingredientes</h2><ul className="ingredients">{ingredients.map((item, i) => <li key={i}><span>{item.name}</span><strong>{item.measure}</strong></li>)}</ul></section>
        <section><h2>Preparación</h2><p className="instructions">{meal.strInstructions}</p></section>
      </div>
    </article>}
  </>;
}