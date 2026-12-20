# 🧗 Bloque Andino · Landing page

Landing page para un gimnasio de escalada **ficticio** en Santiago. Está hecha con HTML, CSS y JavaScript, sin frameworks.

🔗 **Demo en vivo:** https://bravo234.github.io/landing-escalada/

## 🎨 Decisiones de diseño

- **Elemento protagonista**: un **muro de escalada interactivo** dibujado en SVG con JavaScript. Al elegir un color, se iluminan las presas de esa ruta, aparece el camino punteado y se explica su dificultad.
- **Tipografía ancha y pesada**: *Archivo* con ancho 125 % y peso 900 en los titulares, con la energía de una marca deportiva.
- **Paleta del gimnasio**: muro grafito, cemento y los colores reales de las presas.
- La numeración se usa solo en "Tu primera visita", porque ahí sí es una secuencia de pasos.

## ✨ Funcionalidades

- Muro con presas de forma irregular generadas por código, siempre con la misma forma.
- **Horario de clases filtrable** por nivel, con aviso cuando quedan pocos cupos.
- **Calculadora de planes**: según cuántas veces por semana vienes (y si eres estudiante), compara pase diario, pack de 10 y mensual, y marca el más barato.
- Las filas se construyen con DOM (`createElement`), sin `innerHTML`.
- La tabla se reorganiza en celulares y los botones indican su estado con `aria-pressed`.

## 🛠️ Tecnologías

HTML5 semántico · CSS (Grid, contadores, ejes variables de fuente) · SVG generado con JavaScript

---
Gimnasio ficticio creado como proyecto de portafolio por [Gabriel V](https://github.com/bravo234).
