const API_URL = "https://www.themealdb.com/api/json/v1/1";

/**
 * Consulta TheMealDB y valida la colección esperada.
 * Los endpoints de recetas devuelven "meals"; categories.php devuelve "categories".
 */
async function getCollection(url, collectionKey, signal) {
  const resp = await fetch(url, {
    signal,
    headers: { Accept: "application/json" }
  });

  if (!resp.ok) {
    throw new Error(`Error ${resp.status}: no se pudo consultar el recetario.`);
  }

  let payload;
  try {
    payload = await resp.json();
  } catch {
    throw new Error("El servicio devolvió una respuesta que no es JSON válido.");
  }

  if (!payload || typeof payload !== "object" || !(collectionKey in payload)) {
    throw new Error(`La respuesta del servicio no contiene la colección "${collectionKey}".`);
  }

  const collection = payload[collectionKey];

  // TheMealDB utiliza null cuando una búsqueda no encuentra resultados.
  if (collection === null) return [];

  if (!Array.isArray(collection)) {
    throw new Error(`La colección "${collectionKey}" tiene un formato inesperado.`);
  }

  return collection;
}

export const buscar = (term, signal) =>
  getCollection(
    `${API_URL}/search.php?s=${encodeURIComponent(term)}`,
    "meals",
    signal
  );

export const Categorias = (signal) =>
  getCollection(`${API_URL}/categories.php`, "categories", signal);

export const PorCategoria = (category, signal) =>
  getCollection(
    `${API_URL}/filter.php?c=${encodeURIComponent(category)}`,
    "meals",
    signal
  );

export const getMealById = (id, signal) =>
  getCollection(
    `${API_URL}/lookup.php?i=${encodeURIComponent(id)}`,
    "meals",
    signal
  );
