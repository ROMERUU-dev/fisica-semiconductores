# Física de Semiconductores · Portal de estudio

Portal para preparar el ordinario de Física de Semiconductores (UABC), con el temario del
Streetman y Banerjee, *Solid State Electronic Devices*, 7ª ed. Material de estudio personal, no oficial.

**Abrir el portal:** https://romeruu-dev.github.io/fisica-semiconductores/

## Qué tiene

- **12 secciones** (cristales → cuántica → bandas → portadores → exceso → fabricación → unión p-n).
  Cada una trae una lectura con lo importante subrayado y recuadros de *trampas de examen*,
  actividades (tarjetas, ejemplos paso a paso, cálculos, relacionar, ordenar, dibujar) y un test.
  Con **80 %** en el test se desbloquea la siguiente sección.
- **Videos por capítulo** arriba de la lectura de cada sección: la teoría y los ejemplos del libro
  resueltos paso a paso, con un índice de temas que salta al minuto (por ahora el capítulo 1, en las
  secciones 1 y 2). Necesitan internet; lo demás funciona sin conexión.
- **Práctica de diseño inverso de un diodo** (`diodo.html`): tres ejercicios y el original del examen, de
  la corriente y el voltaje a I₀, pₙ, nₚ, los dopajes, los niveles de Fermi, W, E₀, Cⱼ y los gramos de
  impureza por Czochralski, en modo guiado
  (un paso a la vez, con el porqué, la fórmula y la sustitución) o libre, con revisión y respuesta en cada paso, un esquema de la unión que se llena solo y problemas al azar.
- **Dos ordinarios** al final: uno de **falso o verdadero** (50 afirmaciones al azar de un banco de 101)
  y uno **escrito** (abiertas autocalificadas, opción múltiple, V/F y cálculos).
- **Pizarra para Apple Pencil** en todas las páginas: presión, rechazo de palma (el lápiz dibuja y el
  dedo mueve la hoja), resaltador, borrador, deshacer, varias hojas por sección y calculadora científica
  con las constantes del curso (q, k, kT, ni, ε0…). Todo se guarda en el iPad.
- Funciona sin internet después de la primera visita y se puede instalar con
  **Compartir → Agregar a pantalla de inicio**.

## Estructura

```
docs/                 sitio publicado con GitHub Pages (rama main, carpeta /docs)
  index.html          portal con el avance
  seccion.html?s=s01  lectura · actividades · test de cada sección
  final.html?f=vf     ordinario de falso o verdadero (f=normal para el escrito)
  diodo.html?e=1      práctica de diseño inverso de un diodo (e=1, 2, 3, examen o azar)
  casio/               programas en Python para la Casio fx-CG50 (DIODO, CZ, FOTON y el solucionario SOLUC)
  data/sNN.js         contenido de cada sección (ver data/ESQUEMA.md)
  data/videos.js      videos de cada sección y sus temas por minuto
  videos/             los videos (H.264, menos de 100 MB cada uno) y sus pósters
  data/final_*.js     bancos de los ordinarios
  assets/             motor (core, quiz, actividades, pizarra, páginas) y estilos
tools/validar.js      revisa estructura y respuestas de todos los bancos: `node tools/validar.js`
```

Para probarlo en la computadora: `python3 -m http.server 8765 --directory docs` y abrir http://localhost:8765.
