# Love is in the Air — Sitio Institucional

Proyecto final de la materia **Desarrollo Web** (Diplomatura CoderHouse). Sitio institucional estático de 5 páginas para la marca de velas artesanales Love is in the Air, maquetado en HTML semántico y estilado íntegramente con SASS.

## 🌐 Demo en vivo

[Ver sitio publicado](#) — *(completar con la URL de Vercel/Netlify una vez desplegado)*

## 📁 Estructura del proyecto

```
├── index.html                 → Página de inicio (única en la raíz)
├── paginas/
│   ├── nosotros.html
│   ├── productos.html
│   ├── blog.html
│   └── contacto.html
├── scss/
│   ├── style.scss             → Archivo principal, importa todos los partials
│   ├── base/
│   │   ├── _variables.scss    → Paleta, tipografía, breakpoints
│   │   ├── _mixins.scss       → Mixins (responsive, botones, cards, reveal-on-scroll)
│   │   ├── _reset.scss        → Reset y accesibilidad base
│   │   └── _typography.scss   → Escala tipográfica
│   ├── components/
│   │   ├── _navbar.scss
│   │   ├── _buttons.scss      → Sistema de botones con %placeholder + @extend
│   │   ├── _cards.scss
│   │   └── _footer.scss
│   └── pages/
│       ├── _home.scss
│       └── _paginas-internas.scss
├── css/
│   └── style.css              → CSS compilado (no editar a mano)
├── js/
│   └── script.js               → Navbar dinámico, scroll reveal, filtro de productos
└── assets/img/                → Imágenes propias de la marca, optimizadas para web
```

## 🎨 Identidad visual

- **Paleta:** crema, beige arena, terracota, marrón madera + acento verde salvia
- **Tipografía:** Cormorant Garamond (títulos) + Jost (texto)
- **Framework:** Bootstrap 5 (grid, utilidades y componentes base), con todos los estilos genéricos sobrescritos por la identidad propia de la marca en SASS

## ⚙️ Cómo compilar el SASS

```bash
npm install
npx sass scss/style.scss css/style.css --style=expanded
```

## ✅ Requisitos cumplidos

- 5 páginas HTML con contenido distintivo, estructura semántica (`header`, `nav`, `main`, `section`, `article`, `footer`) y SEO on-page (meta description, Open Graph, canonical, alt en todas las imágenes)
- SASS con nesting, partials, mixins, `@extend`/placeholders y variables
- Responsive con Bootstrap grid + media queries propias
- Animaciones: fade/slide-in en el hero, scroll-reveal con IntersectionObserver, transiciones en hover de botones y cards
- Identidad propia: Bootstrap adaptado, sin colores ni estilos genéricos del framework
- Imágenes optimizadas (reducidas ~95% de peso sin pérdida visible de calidad)
- Navegación a las 5 páginas disponible desde cualquier punto del sitio (navbar + footer)

## 📝 Temática elegida y dificultades

El proyecto adapta el sitio institucional de Love is in the Air, marca real de velas artesanales. La principal dificultad fue mantener rutas relativas correctas entre `index.html` (en la raíz) y las 4 páginas secundarias (en `/paginas`), ya que las referencias a `css/`, `js/` y `assets/` cambian de profundidad según la página. Se resolvió usando rutas relativas (`../`) consistentes en cada archivo dentro de `/paginas`.
