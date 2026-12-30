# CentinelaX

Startup ficticia que puntúa de 0 a 100 el riesgo de fraude de los pedidos de una tienda online pequeña y explica por qué.

Práctica 2, «Tu primera startup digital». Universidad Francisco de Vitoria.

- **Web:** https://timoha838hehe.github.io/CentinelaX/
- **Equipo:** Mateo Rodríguez (CEO, COO y CFO), Tymofii Dumanskyi (CTO y CPO) y Guillermo Díaz Guerra (CMO y UX/UI Lead)

## Diseño del producto

CentinelaX nace de la investigación sobre detección de fraude de la Práctica 1. Se dirige a autónomos, marcas y pequeñas tiendas online que no disponen de un equipo especializado en seguridad. El problema es que pueden enviar un pedido fraudulento antes de detectar el riesgo, o dedicar demasiado tiempo a revisar compras normales.

Nuestra propuesta es una evaluación orientativa de cada pedido, de 0 a 100, a partir de señales como importe, coincidencia entre países de pago y envío, hora e intentos de pago. Explicamos qué reglas han influido y recomendamos aprobar, revisar o bloquear. La tienda conserva la decisión final: la demo no bloquea pedidos reales ni es un sistema validado.

### Modelo de negocio

| Plan | Precio mensual | Pedidos al mes |
| --- | ---: | ---: |
| Gratis | 0 € | Hasta 50 |
| Pro | 19 € | Hasta 1.000 |
| Business | 49 € | Hasta 5.000 |

El plan Gratis permite conocer el producto; Pro se orienta a comercios con actividad regular y Business a tiendas con mayor volumen. Por encima de 5.000 pedidos se propone contactar. Los precios son hipótesis académicas, no ofertas comerciales ni un estudio de costes validado.

## Criterios de asignación de roles

- **Mateo Rodríguez Paramo (CEO, COO y CFO):** por su experiencia dirigiendo y diseñando para Bondieu y por su interés en organizar proyectos, asume estrategia, coordinación, precios, socios y documentación. [LinkedIn](https://www.linkedin.com/in/mateo-rodriguez-paramo-074570437/).
- **Tymofii Dumanskyi (CTO y CPO):** asume la arquitectura, el repositorio, la implementación de la demo y la definición de las funcionalidades del producto.
- **Guillermo Díaz Guerra (CMO y UX/UI Lead):** se encarga de la identidad visual, la comunicación, los contenidos y la experiencia del usuario.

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
  - `finance.js`: calcula facturación, costes hipotéticos y margen de un escenario ficticio.
  - `blog.js`: carga y filtra las noticias.
- **JSON:** las noticias están en `data/blog.json`, separadas del código.
- **Git, GitHub y GitHub Pages:** control de versiones y publicación.
- **Inteligencia artificial:** usamos Claude y ChatGPT como apoyo para el diseño, el código y los textos.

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

Seleccionamos cuatro referentes reales del sector; CentinelaX no mantiene acuerdos comerciales con ellos.

| Empresa | Relación con el producto | Web |
| --- | --- | --- |
| Stripe Radar | Prevención de fraude integrada en una plataforma de pagos. | [Stripe Radar](https://stripe.com/radar) |
| SEON | Prevención del fraude en negocios digitales y comercio electrónico. | [SEON](https://seon.io) |
| Sift | Protección antifraude en operaciones digitales. | [Sift](https://sift.com) |
| Feedzai | Prevención de fraude en servicios financieros y pagos. | [Feedzai](https://feedzai.com) |

## Identidad visual y marca

`[COMPLETAR: Guille]`

## Descripción del trabajo realizado

Organizamos las tareas según los roles y acordamos trabajar por ramas, con commits diferenciados, pushes y pull requests revisadas antes de fusionar a main. Tymo preparó la estructura común, los estilos, el inicio, el producto, la demo, el contacto y su perfil. Mateo se encarga de startup, organigrama, socios, legal, recomendador, catálogo, perfil y coordinación de la entrega. Guille se encarga de identidad visual, blog y preguntas frecuentes.

En la página de producto, Tymo dejó preparados el campo de pedidos y el espacio para el resultado. Mateo conectó el recomendador mediante los identificadores existentes. Así, al pasar de 50 a 51 pedidos mensuales, la recomendación cambia de Gratis a Pro. En la página de la startup, el simulador calcula el margen restando los costes fijos y variables de la facturación mensual. Los costes son supuestos académicos.

## Aprendizajes

- **Mateo:** aprendí a conectar mi JavaScript con el HTML de otro compañero mediante identificadores comunes y a comprobar los límites de cada plan.
- **Tymofii:** [Completar con su aprendizaje real].
- **Guillermo:** [Completar con su aprendizaje real].

## Conclusiones

La práctica permite transformar el estudio del fraude en un producto digital con un usuario objetivo, una propuesta de valor y un modelo de negocio. La web estática resulta adecuada para presentar la idea y probar interacciones sin servidor, pero la puntuación sigue siendo orientativa y no sustituye un sistema de prevención validado. La colaboración mediante ramas ayuda a distinguir aportaciones y reducir conflictos; su éxito depende de integrar, probar y explicar el resultado conjuntamente.
