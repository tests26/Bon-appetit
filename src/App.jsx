//Importa las páginas y componentes necesarios para la aplicación.
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Categories from "./pages/Categories.jsx";
import CategoryMeals from "./pages/CategoryMeals.jsx";
import RecipeDetail from "./pages/RecipeDetail.jsx";

//Se establecen las rutas de la aplicación utilizando React Router.
export default function App() {
  return <Routes><Route element={<Layout />}>
    <Route path="/" element={<Home />} />
    <Route path="/categorias" element={<Categories />} />
    <Route path="/categoria/:category" element={<CategoryMeals />} />
    <Route path="/receta/:id" element={<RecipeDetail />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Route></Routes>;
}