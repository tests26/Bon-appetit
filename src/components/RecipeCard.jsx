// Importa los módulos necesarios de React y React Router.
import { memo } from "react";
import { Link } from "react-router-dom";

// Componente que recibe una prop "meal" y renderiza una tarjeta de receta.
function RecipeCard({ meal }) {
  return <article className="recipe-card">
    <Link to={`/receta/${meal.idMeal}`} className="recipe-image-link" aria-label={`Ver receta ${meal.strMeal}`}>
      <img src={meal.strMealThumb} alt={`Imagen ilustrativa ${meal.strMeal}`} loading="lazy" />
    </Link>
    <div className="recipe-info">
      <h2><Link to={`/receta/${meal.idMeal}`}>{meal.strMeal}</Link></h2>
      <Link className="text-link" to={`/receta/${meal.idMeal}`}>Ver receta <span aria-hidden="true">→</span></Link>
    </div>
  </article>;
}
export default memo(RecipeCard);