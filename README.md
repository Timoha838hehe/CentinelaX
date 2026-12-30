# CentinelaX

Startup ficticia que puntúa de 0 a 100 el riesgo de fraude de los pedidos de una tienda online pequeña y explica por qué.

Práctica 2, «Tu primera startup digital». Universidad Francisco de Vitoria.

- **Web:** https://timoha838hehe.github.io/CentinelaX/
- **Equipo:** Mateo Rodríguez (CEO, COO y CFO), Tymofii Dumanskyi (CTO y CPO) y Guillermo Díaz Guerra (CMO y UX/UI Lead)

## Diseño del producto

`[COMPLETAR: Mateo]`

## Criterios de asignación de roles

`[COMPLETAR: Mateo]`

## Mapa de navegación

```text
index.html
├── product.html ── demo.html
├── startup.html
├── team.html ── mateo.html / tymo.html / guille.html
├── blog.html
├── contact.html
└── pie: partners.html, faq.html, legal.html
```

## Tecnologías utilizadas

- **HTML:** estructura de las páginas, con etiquetas que indican su función (`header`, `nav`, `main`, `details`).
- **CSS:** `style.css` es la hoja global y tiene los colores en variables. `home.css`, `demo.css`, `team.css` y `blog.css` guardan lo propio de cada página. El diseño se adapta al móvil con `grid`, `flex` y `@media`.
- **JavaScript**, sin librerías:
  - `main.js`: menú en móvil.
  - `demo.js`: puntúa un pedido de 0 a 100.
  - `banco.js`: prueba 1.000 pedidos inventados y los dibuja en un `canvas`.
  - `form.js`: valida el formulario.
  - `pricing.js`: recomienda un plan.
  - `blog.js`: carga y filtra las noticias.
- **JSON:** las noticias están en `data/blog.json`, separadas del código.
- **Git, GitHub y GitHub Pages:** control de versiones y publicación.
- **Inteligencia artificial:** usamos Claude para apoyar el diseño, el código y los textos.

## Estructura del repositorio

```text
CentinelaX/
├── index.html, 404.html, README.md, LICENSE, .gitignore
├── public/   páginas secundarias y perfiles
├── css/      estilos y tipografías
├── js/       scripts
├── data/     noticias en JSON
├── images/   logo, ilustraciones y fotos
└── docs/     documentos descargables
```

## Decisiones técnicas

- **Sin frameworks.** Lo que hay en el repositorio es lo que ve el navegador.
- **Reglas en vez de IA en la demo.** Cada señal suma puntos, así que se puede explicar cada resultado: de 0 a 39 aprobar, de 40 a 69 revisar y de 70 a 100 bloquear.
- **Trato justo.** Se mira si el país de envío y el de la tarjeta coinciden, no cuál es.
- **Rutas relativas.** Las páginas de `public/` suben un nivel con `../`. Así funcionan igual en local y en GitHub Pages.
- **Formulario sin servidor.** Valida y avisa en el navegador, sin enviar ni guardar datos.

## Problemas técnicos y soluciones

| Problema | Solución |
| --- | --- |
| `fetch` no carga el JSON si se abre la página con doble clic | Probar con un servidor local o en la web publicada, y mostrar un aviso si falla |
| La página 404 puede salir en cualquier ruta y rompe las rutas relativas | Usa la ruta completa `/CentinelaX/` y lleva el CSS dentro |
| El recomendador de planes depende de `pricing.js` | Está oculto en el HTML y lo muestra el propio script, así nunca se ve sin funcionar |

## Selección de socios

`[COMPLETAR: Mateo]`

## Identidad visual y marca

La marca parte de la palabra «centinela», alguien que vigila por esto mismo el logo es un escudo con un ojo.

- **Violeta oscuro `#1D1433`**: textos, botones y logo.
- **Verde `#7FD6B8`, amarillo `#FFD24A` y rosa `#FF7D92`**: aprobar, revisar y bloquear. Siempre van junto a la palabra, para no depender solo del color.
- **Ilustraciones**: una tienda, un control y una puerta cerrada cuentan esas tres decisiones sin palabras. El blog tiene una cartelera y las preguntas frecuentes, una señal.

Los colores están definidos como variables en `css/style.css`. El logo, los iconos y las ilustraciones son SVG y los mockups, WebP, para que pesen poco.

En mi primera versión el logo era una torre de vigilancia, elegida tras ponderar distintas opciones, y el color principal era el azul por la sensación de tranquilidad y seguridad que se le suele atribuir. Al juntar las partes, elegimos el escudo de la web de Tymo y adaptamos las imágenes a sus colores, este cambio fue hecho viendo el diseño  de la web, utilizar solo el color azul podía dar un resultado monótono, aburrido y hacer que fuese de lectura más densa, al incluir los colores previamente mencionados solucionamos estos errores. También cambiamos el logo de la torre al escudo puesto que representaba mejor el propósito de defender vigilando.

- **Público:** personas que llevan una tienda online pequeña y no tienen equipo antifraude.
- **Mensaje:** puntuamos cada pedido y te explicamos el porqué.
- **Tono:** claro y cercano, sin tecnicismos ni promesas de detectar todo el fraude.


## Descripción del trabajo realizado

`[COMPLETAR: Mateo]`

## Aprendizajes

- **Mateo:** `[COMPLETAR: Mateo]`
- **Tymo:** `[COMPLETAR: Tymo]`
- **Guille:** Utilización de Visual Studio Code y GitHub, el coordinar el trabajo para que quede de forma cohesionada y tenga toda la web la misma estética fueron las partes en las que más me atascé, además de errores al utilizar Visual Studio y  GitHub por no haber trabajado antes con estas herramientas los cuales Claude fue explicándome y ayudándome a solucionar a lo largo del trabajo.

## Conclusiones

`[COMPLETAR: Mateo]`

## Uso de inteligencia artificial

### Guille

- **Herramienta y versión:** Claude, modelo Claude Opus 5.6 (Anthropic).
- **Dónde se usó:** los iconos, los mockups y las ilustraciones del blog; código del blog; búsqueda de fuentes; adaptación de todo a la web del grupo. Las páginas parten del borrador que preparó Tymo, y el logo es el de su web. 
- **Qué hice yo:** Comprobación y lectura de todas las fuentes, decisiones estéticas, segunda redacción de texto tras la IA.
- **Cómo lo comprobé:** Abriendo las fuentes y leyendo su contenido para comprobar su veracidad.
- **Por qué esta herramienta y no otra:** Me da enlaces a las fuentes, que puedo comprobar, y es un gran apoyo para explicarme lo que no entiendo y aprender mientras hago el trabajo.
- **Reflexión crítica:** Me ayudó mucho en el trabajo técnico, pues al ser el primer trabajo real que hago con algunas de estas herramientas necesité asistencia para entenderlas y usarlas. También hizo mucho más fácil encontrar la información, después revisé las fuentes para comprobar su veracidad. Aunque falló en apartados estéticos, algunas instrucciones de cómo abrir o subir documentos.
