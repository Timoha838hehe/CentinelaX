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

La marca parte de la palabra «centinela», alguien que vigila. Por eso el logo es un escudo con un ojo.

- **Violeta oscuro `#1D1433`**: textos, botones y logo.
- **Verde `#7FD6B8`, amarillo `#FFD24A` y rosa `#FF7D92`**: aprobar, revisar y bloquear. Siempre van junto a la palabra, para no depender solo del color.
- **Ilustraciones**: una tienda, un control y una puerta cerrada cuentan esas tres decisiones sin palabras. El blog tiene una cartelera y las preguntas frecuentes, una señal.

Los colores están definidos como variables en `css/style.css`. El logo, los iconos y las ilustraciones son SVG y los mockups, WebP, para que pesen poco.

En la primera versión, Guille diseñó una torre de vigilancia en azul porque le transmitía seguridad. Al juntar las páginas, vimos que con un solo color costaba distinguir las tres decisiones. Mantuvimos el escudo con el ojo que había propuesto Tymo porque reunía las ideas de vigilancia y protección, y adaptamos las ilustraciones a la paleta común.

- **Público:** personas que llevan una tienda online pequeña y no tienen equipo antifraude.
- **Mensaje:** puntuamos cada pedido y te explicamos el porqué.
- **Tono:** claro y cercano, sin tecnicismos ni promesas de detectar todo el fraude.


## Descripción del trabajo realizado

Organizamos las tareas según los roles y acordamos trabajar por ramas, con commits diferenciados, pushes y pull requests revisadas antes de fusionar a main. Tymo preparó la estructura común, los estilos, el inicio, el producto, la demo, el contacto y su perfil. Mateo se encarga de startup, organigrama, socios, legal, recomendador, catálogo, perfil y coordinación de la entrega. Guille se encarga de identidad visual, blog y preguntas frecuentes.

En la página de producto, Tymo dejó preparados el campo de pedidos y el espacio para el resultado. Mateo conectó el recomendador mediante los identificadores existentes. Así, al pasar de 50 a 51 pedidos mensuales, la recomendación cambia de Gratis a Pro. En la página de la startup, el simulador calcula el margen restando los costes fijos y variables de la facturación mensual. Los costes son supuestos académicos.

## Aprendizajes

- **Mateo:** Al guardar los dos últimos commits en la rama equivocada, aprendí a mirar en qué rama estaba con `git status` y a comprobar con `git log` dónde se habían guardado. También aprendí a conectar el recomendador con el HTML de Tymo usando los mismos identificadores.
- **Tymo:** Lo que más me ayudó a entender JavaScript fue hacer que, al cambiar los datos de un pedido, se actualizaran tanto la puntuación como los motivos. También aprendí a separar el código de la demo del banco de pruebas para poder probar muchos pedidos sin introducirlos uno a uno.
- **Guille:** Lo que más me costó fue aprender a usar Visual Studio Code y GitHub a la vez que intentábamos que las páginas de los tres tuviesen el mismo estilo. Cuando me atascaba, le pedía a Claude que me explicase el error y cómo solucionarlo.

## Conclusiones

En la primera práctica investigamos cómo se detecta el fraude. En esta tuvimos que pensar qué le serviría a alguien que lleva una tienda pequeña. Por ejemplo, si el país de la tarjeta y el del envío son distintos, puede que alguien esté comprando un regalo para otra persona. Por eso decidimos mostrar los motivos de la puntuación y dejar que la tienda tome la decisión.

Al juntar las páginas vimos que nos habría ahorrado tiempo acordar antes algunos detalles, como el logo y los colores. En cambio, repartirnos el recomendador funcionó bien porque ya sabíamos qué campo iba a leer el JavaScript y dónde se mostraría el resultado.

Si siguiéramos con el proyecto, probaríamos la demo con personas que lleven tiendas online para ver si entienden las recomendaciones. Los 1.000 pedidos inventados nos permiten ver cómo se comportan las reglas, pero no sabemos cuántos pedidos legítimos marcarían por error en una tienda real.

## Uso de inteligencia artificial

### Mateo

- **Herramienta utilizada:** ChatGPT (OpenAI).
- **Dónde la usé:** para organizar mis tareas, preparar textos y código de mis páginas, trabajar en el recomendador y el simulador económico y entender los comandos de Git.
- **Qué hice yo:** incorporé los archivos al proyecto, organicé mis cambios en tres ramas y subí los commits a GitHub.
- **Cómo lo comprobé:** comparé los mensajes de Git Bash con lo que esperaba ver. Así localicé los dos commits que había hecho en `main` y comprobé que también estaban en `mateo/perfil` después de subirlos.
- **Por qué la elegí:** podía pegar el resultado de la terminal y pedir que me explicara el siguiente paso.
- **Reflexión crítica:** algunas instrucciones partían de una versión anterior del proyecto. Por ejemplo, al revisar el HTML de Tymo vimos que el campo del recomendador ya estaba creado. Si hubiese pegado el bloque entero otra vez, habría acabado con dos campos iguales.

### Guille

- **Herramienta y versión:** Claude, modelo Claude Opus 5.6 (Anthropic).
- **Dónde se usó:** los iconos, los mockups y las ilustraciones del blog; código del blog; búsqueda de fuentes; adaptación de todo a la web del grupo. Las páginas parten del borrador que preparó Tymo, y el logo es el de su web. 
- **Qué hice yo:** Comprobación y lectura de todas las fuentes, decisiones estéticas, segunda redacción de texto tras la IA.
- **Cómo lo comprobé:** Abriendo las fuentes y leyendo su contenido para comprobar su veracidad.
- **Por qué esta herramienta y no otra:** Me da enlaces a las fuentes, que puedo comprobar, y es un gran apoyo para explicarme lo que no entiendo y aprender mientras hago el trabajo.
- **Reflexión crítica:** Me ayudó mucho en el trabajo técnico, pues al ser el primer trabajo real que hago con algunas de estas herramientas necesité asistencia para entenderlas y usarlas. También hizo mucho más fácil encontrar la información, después revisé las fuentes para comprobar su veracidad. Aunque falló en apartados estéticos, algunas instrucciones de cómo abrir o subir documentos.

### Tymo

- **Herramienta y versión:** Claude de Anthropic, mediante una suscripción de pago.
- **Dónde se usó:** Principalmente en la organización de los archivos del proyecto, el desarrollo de la página principal, la demo de detección de fraude, el banco de pruebas, la validación del formulario y la resolución de errores de JavaScript y CSS.
- **Qué hice yo:** Definir el funcionamiento de la aplicación, decidir qué características debía tener el producto, organizar el repositorio y adaptar el código a las necesidades del proyecto y del resto del equipo.
- **Cómo lo comprobé:** Probando diferentes combinaciones de pedidos en la demo, cambiando los valores de entrada, comprobando los resultados y revisando que el formulario detectase los datos incorrectos.
- **Por qué esta herramienta y no otra:** Me resultaba cómoda para trabajar con varios archivos de código y entender cómo se relacionaban entre ellos. También podía pedirle que me explicase determinados errores de forma más sencilla.
- **Reflexión crítica:** Al ser uno de nuestros primeros proyectos web en grupo, la inteligencia artificial me ha ayudado bastante a entender conceptos que todavía no dominaba. Una de las dificultades ha sido conseguir que todas las partes funcionasen juntas, sobre todo al modificar archivos que dependían de otros. Creo que ha sido una herramienta útil para aprender, aunque es necesario entender el código antes de incorporarlo al proyecto.
