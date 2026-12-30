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

`[COMPLETAR: Guille]`

## Descripción del trabajo realizado

`[COMPLETAR: Mateo]`

## Aprendizajes

`[COMPLETAR: los tres, una o dos frases cada uno]`

## Conclusiones

`[COMPLETAR: Mateo]`
