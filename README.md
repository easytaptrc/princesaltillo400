# Prince St. 400 · Prince Fitness Club

Sitio web de **Prince Fitness Club St. 400**, el gym más grande de La Laguna
(Calzada Saltillo 400 y Gómez Morín, Torreón, Coah. · Tel. 871 721 9627).

Sitio estático (HTML + CSS + JavaScript, sin dependencias ni compilación).

## Ver el sitio

Abre `index.html` en el navegador o publícalo en cualquier hosting estático
(GitHub Pages, Netlify, Vercel, etc.).

**GitHub Pages:** Settings → Pages → *Deploy from a branch* → `main` / `(root)`.

## Estructura

```
index.html            Página principal
css/styles.css        Estilos (diseño minimalista, responsive)
js/main.js            Pantalla de carga, menú, animaciones, galería
assets/img/           Logo original, favicon y fotos del gym
assets/video/hero.mp4 Video de portada (sin audio)
```

## Contenido

- Pantalla de carga con el logo original de Prince Fitness Club.
- Video de portada y fotografías tomadas de las publicaciones de
  [@princesaltillo400](https://www.instagram.com/princesaltillo400/).
- Secciones: el club, zonas, membresías, galería, ubicación con mapa.
- Compatible con teléfonos, tablets y computadoras (320 px en adelante,
  vertical y horizontal), con soporte para notch/safe-area en iPhone,
  movimiento reducido y modo de ahorro de datos.

## Actualizar datos

- **Precios / promociones:** sección `#membresias` en `index.html`.
- **Horarios:** sección `#visitanos` en `index.html` (actualmente remite al teléfono).
- **Fotos:** reemplaza los archivos en `assets/img/` manteniendo el mismo nombre.
