# SEO: operación y tareas externas

## Estado

- **Implementado y validado localmente:** HTML prerenderizado para las diez rutas públicas, Helmet para navegación cliente, catálogo central de metadatos y sitemap generado en cada build.
- **Publicación:** el sitio se publica en cPanel con el workflow manual `Deploy a cPanel (FTP)`. Confirmar el resultado del workflow y revisar el sitio público después de cada ejecución.
- **Search Console (28/11/2026):** la propiedad de dominio está operativa y el sitemap figura como Correcto, con diez URLs descubiertas. Google eligió `/formula-sae` como canónica de esa página. La portada HTTP figura excluida por redirección a HTTPS. Se solicitó la indexación de `/sumate` y Google confirmó la recepción.

## Search Console

### Línea de base en Argentina

Del 30/10 al 26/11 de 2026, búsqueda web, país Argentina. Total de la propiedad: 39 clics, 879 impresiones, 4,4 % de CTR y posición media 7,0.

| Consulta | Clics | Impresiones | CTR | Posición media |
| --- | ---: | ---: | ---: | ---: |
| `utn ba motorsport` | 8 | 14 | 57,1 % | 1,1 |
| `formula student` | 0 | 302 | 0 % | 6,6 |
| `formula sae` | 2 | 154 | 1,3 % | 7,9 |
| `formula sae argentina` | 1 | 16 | 6,3 % | 6,4 |
| `formula student argentina` | 0 | 10 | 0 % | 7,4 |

### Verificación y seguimiento

1. Verificar que `/formula-sae` responde correctamente y que `/formula-student` redirige allí. Conservar esa redirección, porque la URL vieja todavía registra impresiones. Comprobar que `/index.html` redirige a `/` y que el sitemap lista solo rutas canónicas.
2. Inspeccionar `/formula-sae` y solicitar que Google vuelva a rastrearla después del despliegue. Revisar si se indexó `/sumate`, que figuraba como descubierta sin rastreo.
3. Comparar períodos de 28 días con el mismo filtro de Argentina. Seguir los clics, las impresiones, el CTR y la posición de cada consulta y el traspaso de impresiones desde `/formula-student` hacia `/formula-sae`.
4. Buscar referencias editoriales desde páginas institucionales o notas técnicas. Search Console registra cuatro enlaces externos de `utn.edu.ar` y ninguno hacia `/formula-sae`. Una nota sobre el desarrollo del auto puede enlazar la guía de la competencia o `/el-auto` si acompaña el contenido.

## Borrador de solicitud de enlace institucional

Destino recomendado: `https://utnbamotorsport.com.ar/el-equipo` para una nota de proyectos estudiantiles, ingeniería o extensión; usar Home si el enlace aparece en un directorio institucional general.

Texto de enlace sugerido: **UTN BA Motorsport**.

Descripción: Equipo de estudiantes de la Facultad Regional Buenos Aires de la Universidad Tecnológica Nacional que trabaja en el desarrollo de un Mini Fórmula 1 eléctrico para Fórmula SAE.

**Asunto:** Proyecto estudiantil de ingeniería: UTN BA Motorsport

Hola, equipo de comunicación institucional:

Les escribimos para acercarles UTN BA Motorsport, un proyecto de estudiantes de la Facultad Regional Buenos Aires que desarrolla un Mini Fórmula 1 eléctrico para Fórmula SAE. El sitio presenta al equipo, sus áreas de trabajo y el proyecto: https://utnbamotorsport.com.ar/el-equipo

Si consideran que resulta útil para estudiantes y la comunidad universitaria, ¿podrían incluir una referencia a UTN BA Motorsport en una página institucional pertinente, por ejemplo en proyectos estudiantiles, ingeniería, extensión o noticias?

Texto sugerido: **UTN BA Motorsport**. Podemos facilitar información adicional y material del proyecto si lo necesitan.

Muchas gracias,
Equipo UTN BA Motorsport

Este borrador no se envió. No se identificó ni inventó una dirección de correo de webmaster.

### Verificación del enlace cuando se publique

- Abrir la página institucional y confirmar que el enlace apunta al dominio oficial y al destino acordado.
- Comprobar que el enlace funciona sin sesión y que no redirige a una URL rota.
- Confirmar que el contexto describe el proyecto correctamente y que el enlace es visible para lectores.
- Registrar URL de origen, texto del enlace y fecha de publicación.

## Medición de rendimiento

Build de referencia local previo a los cambios: Vite 5.4.21, Home/El equipo/Sponsors compartían un bundle JS de 389.73 kB (122.79 kB gzip) y CSS de 64.09 kB (12.08 kB gzip). No se ejecutó Lighthouse ni se midieron LCP, CLS o TBT en un navegador móvil; no hay una comparación de esos indicadores todavía.

Build posterior local: Vite 6.4.3, bundle de entrada 360.70 kB (115.04 kB gzip), CSS de entrada 17.74 kB (4.12 kB gzip), con chunks de página separados. El JS de entrada bajó aproximadamente 7.4% (6.3% gzip) y el CSS 72.3%; Home y las rutas internas cargan su chunk al entrar. Las cifras de recursos no equivalen a una puntuación Lighthouse ni a métricas de campo.

Para completar la línea de base comparable, correr Lighthouse en modo móvil tres veces en cada una de Home, El equipo y Sponsors, registrar la mediana de Performance, LCP, CLS y TBT, además del tamaño transferido y solicitudes. Repetir con el mismo equipo, red, versión del navegador, build y caché. INP requiere datos reales de usuarios cuando estén disponibles.

## Referencias para asistentes y buscadores

`public/llms.txt` contiene el índice curado. En cada build, `scripts/ai-content.js` genera versiones Markdown de las diez rutas, referencias de prensa, FAQs y guía del visor, `llms-full.txt` y `organization.json`. Los textos se obtienen de los mismos locales, noticias, sponsors y fuentes de prensa que usa la web. No editar los archivos de `dist` a mano.

Las páginas enlazan su versión Markdown con `rel="alternate"` y el índice con `rel="describedby"`. `robots.txt` mantiene sus directivas de rastreo; los comentarios de referencias no agregan reglas no estándar. Publicar estos archivos ayuda a ofrecer contexto legible, pero no garantiza indexación, posicionamiento ni uso por un asistente.

Al actualizar la propuesta comercial, revisar las aclaraciones sobre objetivos, cobertura editorial y alcance de beneficios. Los tests verifican cobertura de rutas, enlaces del índice, sponsors actuales y fechas disponibles.
