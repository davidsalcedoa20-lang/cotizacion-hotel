# NEXA — Landing de Cotización

Landing premium para presentar la propuesta comercial de **Plataforma Web para Hotel** ($900.000 COP).

## Stack

- HTML5 + CSS moderno (variables, glassmorphism)
- JavaScript modular (ES modules)
- GSAP + ScrollTrigger
- Lenis (scroll suave)

## Cómo verla

Abre `index.html` en el navegador, o sirve la carpeta con un servidor local:

```bash
# Python
python -m http.server 5500

# Node
npx serve .
```

Luego visita `http://localhost:5500`.

> Los módulos ES requieren servir por HTTP (no `file://`) para que `import` funcione.

## Estructura

```
├── index.html
├── css/
│   ├── styles.css
│   └── animations.css
└── js/
    ├── main.js
    ├── animations.js
    └── effects.js
```
