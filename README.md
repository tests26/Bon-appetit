# Descripción

Proyecto frontend que funciona como recetario digital, que permite buscar y consultar recetas, buscar por categorías y observar todos los detalles disponibles de las mismas.

## API externa
TheMealDB: https://www.themealdb.com/api.php

## Tecnologías utilizadas
- React 18
- Vite
- React Router DOM
- Fetch API
- CSS responsivo

## Requisitos
Node.js 18 o superior y npm.
Requiere conexión a internet para los datos de las recetas

## Instalación
```bash
npm install
npm run dev
```
Abra la dirección local que indica Vite, normalmente http://localhost:5173.

## Compilación
```bash
npm run build
npm run preview
```

## Pruebas
npm test 
npm run check

## Vistas y rutas
- `/`: buscador de recetas.
- `/categorias`: categorías disponibles.
- `/categoria/:category`: recetas de una categoría.
- `/receta/:id`: detalle, ingredientes e instrucciones.


## Accesibilidad
- Navegación semántica y etiquetas de formulario.
- Foco visible para teclado.
- Textos alternativos en imágenes informativas.
- Mensajes de carga y error .


## Optimización
- Imágenes con `loading="lazy"`.
- `React.memo` para tarjetas de recetas.
- `AbortController` para cancelar solicitudes al cambiar de vista.
- `Promise`/async-await y manejo de errores.
- `encodeURIComponent` para parámetros de búsqueda.
- Renderizado de listas con claves estables.
- Se valida la colección: `meals` para recetas y `categories` para categorías.
- La pantalla principal carga recetas de ejemplo (`chicken`) automáticamente al entrar.
- La pantalla de categorías carga sus datos al abrirse.
- Ambas vistas cancelan solicitudes pendientes al desmontarse o reiniciar la consulta.
- Los errores de red, respuestas HTTP no exitosas y estructuras JSON inesperadas se muestran en la interfaz.
- El botón de reintento vuelve a ejecutar la solicitud sin recargar toda la página.


## Enlaces

- Videos demostrativos
https://drive.google.com/drive/folders/1IyaYF4DvPm-8iKMwkRR2qff2-GIufjU_?usp=sharing

- Despliegue
https://bon-appetit-f5ba1.web.app/

