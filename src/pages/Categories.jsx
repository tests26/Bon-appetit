import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../api.js";
import Feedback from "../components/Feedback.jsx";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      setStatus("loading");
      setError("");

      try {
        const data = await getCategories(controller.signal);
        setCategories(data);
        setStatus("success");
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Ocurrió un error inesperado.");
          setStatus("error");
        }
      }
    }

    loadCategories();
    return () => controller.abort();
  }, [reloadKey]);

  function retryLoad() {
    setReloadKey((previous) => previous + 1);
  }

  return <>
    <section className="page-banner">
      <p className="eyebrow">ENCUENTRA TU INSPIRACIÓN</p>
      <h1>Explora por categoría</h1>
      <p>Elige un tipo de comida y descubre recetas relacionadas.</p>
    </section>

    <section className="section">
      <Feedback status={status} error={error} onRetry={retryLoad} />

      {status === "success" && categories.length === 0 && (
        <p className="empty" role="status">No hay categorías disponibles en este momento.</p>
      )}

      {status === "success" && categories.length > 0 && (
        <div className="category-grid">
          {categories.map((category) => (
            <Link
              className="category-card"
              key={category.idCategory}
              to={`/categoria/${encodeURIComponent(category.strCategory)}`}
            >
              <img src={category.strCategoryThumb} alt="" loading="lazy" />
              <span>{category.strCategory}</span>
              <span className="category-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      )}
    </section>
  </>;
}
