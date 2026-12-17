//Importa los módulos necesarios.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Categorias } from "../api.js";
import Feedback from "../components/Feedback.jsx";

//Página de categorías.
export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function cargarCategorias() {
      setStatus("loading");
      setError("");

      try {
        const data = await Categorias(controller.signal);
        setCategories(data);
        setStatus("success");
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Ocurrió un error.");
          setStatus("error");
        }
      }
    }

    cargarCategorias();
    return () => controller.abort();
  }, [reloadKey]);

  function retryLoad() {
    setReloadKey((previous) => previous + 1);
  }

  return <>
    <section className="page-banner">
      <h1>Categorías</h1>
    </section>

    <section className="section">
      <Feedback status={status} error={error} onRetry={retryLoad} />

      {status === "success" && categories.length === 0 && (
        <p className="empty" role="status">No hay categorías disponibles.</p>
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
