# VerdeMesa — Recetario digital con React

Proyecto frontend independiente del directorio de usuarios. Permite buscar recetas, explorar categorías y consultar ingredientes e instrucciones.

## Tecnologías
- React 18
- Vite
- React Router DOM
- Fetch API
- CSS responsivo

## Requisitos
Node.js 18 o superior y npm.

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

## Vistas y rutas
- `/`: buscador de recetas.
- `/categorias`: categorías disponibles.
- `/categoria/:category`: recetas de una categoría.
- `/receta/:id`: detalle, ingredientes e instrucciones.

## API externa
TheMealDB: https://www.themealdb.com/api.php
Se utilizan los endpoints de búsqueda, categorías, filtro por categoría y detalle de receta. El servicio público de demostración no requiere API key.

## Accesibilidad
- Documento en español.
- Enlace para saltar al contenido.
- Navegación semántica y etiquetas de formulario.
- Foco visible para teclado.
- Textos alternativos en imágenes informativas.
- Mensajes de carga y error anunciados mediante roles accesibles.
- Respeta `prefers-reduced-motion`.

## Optimización
- Imágenes con `loading="lazy"`.
- `React.memo` para tarjetas de recetas.
- `AbortController` para cancelar solicitudes al cambiar de vista.
- `Promise`/async-await y manejo de errores.
- `encodeURIComponent` para parámetros de búsqueda.
- Renderizado de listas con claves estables.

## Nota de funcionamiento
Se requiere Internet para consultar TheMealDB y cargar las imágenes de recetas. Los datos pertenecen al servicio externo y pueden variar.

## Corrección de carga inicial (diciembre de 2026)
- La consulta genérica de la API ahora valida la colección esperada: `meals` para recetas y `categories` para categorías.
- La pantalla principal carga recetas de ejemplo (`chicken`) automáticamente al entrar.
- La pantalla de categorías carga sus datos al abrirse.
- Ambas vistas cancelan solicitudes pendientes al desmontarse o reiniciar la consulta.
- Los errores de red, respuestas HTTP no exitosas y estructuras JSON inesperadas se muestran en la interfaz.
- El botón de reintento vuelve a ejecutar la solicitud sin recargar toda la página.
