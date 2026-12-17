const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

/**
 * Consulta TheMealDB y valida la colección esperada.
 * Los endpoints de recetas devuelven "meals"; categories.php devuelve "categories".
 */
async function getCollection(url, collectionKey, signal) {
  const response = await fetch(url, {
    signal,
    headers: { Accept: "application/json" }
  });

  if (!response.ok) {
    throw new Error(`Error ${response.status}: no se pudo consultar el recetario.`);
  }

  let payload;
  try {
    payload = await response.json();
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

export const searchMeals = (term, signal) =>
  getCollection(
    `${BASE_URL}/search.php?s=${encodeURIComponent(term)}`,
    "meals",
    signal
  );

export const getCategories = (signal) =>
  getCollection(`${BASE_URL}/categories.php`, "categories", signal);

export const getMealsByCategory = (category, signal) =>
  getCollection(
    `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`,
    "meals",
    signal
  );

export const getMealById = (id, signal) =>
  getCollection(
    `${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`,
    "meals",
    signal
  );
