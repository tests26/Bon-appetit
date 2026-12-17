//Importa lo necesario para la aplicación.
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles.css"; //Hoja de estilos de la aplicación.

//Renderiza la aplicación en el elemento con id "root" del HTML.
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>
);