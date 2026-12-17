import { memo } from "react";
import { Link } from "react-router-dom";

function RecipeCard({ meal }) {
  return <article className="recipe-card">
    <Link to={`/receta/${meal.idMeal}`} className="recipe-image-link" aria-label={`Ver receta ${meal.strMeal}`}>
      <img src={meal.strMealThumb} alt={`Presentación del platillo ${meal.strMeal}`} loading="lazy" />
    </Link>
    <div className="recipe-info">
      <h2><Link to={`/receta/${meal.idMeal}`}>{meal.strMeal}</Link></h2>
      <Link className="text-link" to={`/receta/${meal.idMeal}`}>Ver ingredientes e instrucciones <span aria-hidden="true">→</span></Link>
    </div>
  </article>;
}
export default memo(RecipeCard);