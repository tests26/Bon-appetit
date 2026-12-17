import { useEffect, useState } from "react";
import { searchMeals } from "../api.js";
import RecipeCard from "../components/RecipeCard.jsx";
import Feedback from "../components/Feedback.jsx";

export default function Home() {
  const [term, setTerm] = useState("");
  // "chicken" permite mostrar recetas desde la primera visita.
  const [submitted, setSubmitted] = useState("chicken");
  const [searchKey, setSearchKey] = useState(0);
  const [recipes, setRecipes] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadInitialRecipes() {
      setStatus("loading");
      setError("");

      try {
        const data = await searchMeals(submitted, controller.signal);
        setRecipes(data);
        setStatus("success");
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Ocurrió un error inesperado.");
          setStatus("error");
        }
      }
    }

    loadInitialRecipes();
    return () => controller.abort();
  }, [submitted, searchKey]);

  function handleSubmit(event) {
    event.preventDefault();
    const value = term.trim();
    if (!value) return;

    setSubmitted(value);
    setSearchKey((previous) => previous + 1);
  }

  function retrySearch() {
    setSearchKey((previous) => previous + 1);
  }

  return <>
    <section className="hero">
      <p className="eyebrow">COCINA, DESCUBRE, DISFRUTA</p>
      <h1>Una buena receta<br /><em>siempre reúne.</em></h1>
      <p>Encuentra inspiración para tu próxima comida. Busca platillos y descubre nuevas ideas para cocinar.</p>
      <form className="search-form" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="recipe-search">Buscar recetas por nombre o ingrediente</label>
        <input
          id="recipe-search"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          placeholder="Ej. pasta, curry, salmon…"
        />
        <button className="btn" type="submit" disabled={!term.trim()}>
          Buscar recetas
        </button>
      </form>
      <p className="search-hint">Sugerencia: prueba con “pasta”, “chicken” o “cake”.</p>
    </section>

    <section className="section" aria-labelledby="results-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">ELIGE TU PRÓXIMO PLATILLO</p>
          <h2 id="results-title">Recetas para explorar</h2>
        </div>
        {status === "success" && <span className="result-pill">{recipes.length} resultados</span>}
      </div>

      <Feedback status={status} error={error} onRetry={retrySearch} />

      {status === "success" && recipes.length === 0 && (
        <p className="empty" role="status">
          No encontramos recetas para “{submitted}”. Intenta con otra búsqueda.
        </p>
      )}

      {status === "success" && recipes.length > 0 && (
        <div className="recipe-grid">
          {recipes.map((meal) => <RecipeCard key={meal.idMeal} meal={meal} />)}
        </div>
      )}
    </section>
  </>;
}
