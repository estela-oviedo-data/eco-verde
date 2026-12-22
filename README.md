# EcoVerde

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white&style=for-the-badge) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white&style=for-the-badge) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black&style=for-the-badge)

Vivero online con un test de 3 preguntas que recomienda la planta ideal, catálogo filtrable por luz y favoritos que se guardan en el navegador.

**🔗 Demo en vivo:** https://estela-oviedo-data.github.io/eco-verde/

![Captura de EcoVerde en escritorio](images/captura-escritorio.png)

## ✨ Funcionalidades

- Test con `FormData` que puntúa cada planta y elige la mejor
- Excluye plantas tóxicas si hay mascotas
- Catálogo filtrable por cantidad de luz
- Favoritos persistentes con localStorage
- Ilustración SVG con hojas que se mecen

## 🛠️ Tecnologías

- HTML5 semántico
- CSS3 (variables, Flexbox, Grid, animaciones, diseño responsive)
- JavaScript moderno (ES6+), sin frameworks ni librerías
- Fuentes de Google Fonts: Fraunces + Nunito

## 🧠 Lo que practiqué

- Algoritmo de puntuación con `map` + `sort`
- `Object.fromEntries(new FormData(form))`
- Spread operator
- localStorage con `JSON.stringify/parse`
- SVG inline

## 🎨 Diseño

- **Paleta:** Menta `#E9F7EF`, hoja `#2D6A4F`, girasol `#FFD60A`, maceta `#FF6B6B`
- **Tipografía:** Fraunces + Nunito
- Responsive desde 360 px, foco visible con teclado y respeto por `prefers-reduced-motion`.

<img src="images/captura-movil.png" alt="Vista en celular" width="260">

## 📁 Estructura

```
eco-verde/
├── index.html
├── assets/
│   ├── css/styles.css
│   └── js/main.js
├── docs/DOCUMENTACION.md
├── images/              # capturas
├── tests/               # pruebas automáticas
└── version_history/CHANGELOG.md
```

## ▶️ Cómo verlo

1. Descargá o cloná el repositorio: `git clone https://github.com/estela-oviedo-data/eco-verde.git`
2. Abrí `index.html` con doble clic, o usá la extensión **Live Server** de VS Code.

## ✅ Pruebas

Con Node.js instalado, desde la carpeta del proyecto:

```bash
node --test tests/test_estructura.mjs
```

Verifica SEO básico, semántica, accesibilidad de imágenes y que existan los archivos CSS y JS.

## 🚀 Próximas mejoras

- [ ] Carrito de compras
- [ ] Recordatorio de riego con notificaciones
- [ ] Página de detalle por planta

## 👩‍💻 Autora

**Estela Oviedo Cortez** — Desarrolladora Full Stack en formación.
[LinkedIn](https://www.linkedin.com/in/estela-oviedo-cortez-796303228) · [GitHub](https://github.com/estela-oviedo-data)

## 📄 Licencia

MIT. Ver [LICENSE](LICENSE).
