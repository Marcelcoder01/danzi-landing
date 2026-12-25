# Danzi — Portal de entrada y selección de producto

## 1. Misión para Codex
Actúa como Senior Product Designer, Creative Developer y Senior Frontend Engineer. Inspecciona primero el repositorio actual de la landing, sus rutas, componentes, estilos, assets, logo y convenciones. Implementa una nueva experiencia de entrada al dominio que eleve la percepción de marca de Danzi y permita elegir entre sus dos productos. No reconstruyas la landing Academy existente ni modifiques el repositorio de la aplicación de gestión.

Danzi es un ecosistema de software para el mundo del baile. Actualmente la prioridad comercial es Danzi Academy, orientado a academias y profesores independientes: gestión de alumnos, clases, horarios, matrículas, asistencia y registro de pagos. Danzi Student está en desarrollo y no debe presentarse como disponible.

## 2. Arquitectura y navegación
- `/`: nuevo portal de marca y selección de producto.
- `/academy`: landing comercial Academy actualmente existente, conservando su contenido, CTA, componentes y funcionalidad.
- Student: sin navegación ni ruta pública nueva en esta fase. Mostrar `Danzi Student (Pronto)` como control deshabilitado.
- Si el framework actual exige otra convención de rutas, adapta la implementación manteniendo estas URLs públicas. No cambies de framework ni añadas un router innecesariamente.
- Mantén los enlaces internos, anchors, navegación, formularios, assets y enlaces a la aplicación existentes al trasladar Academy. El logo de Academy debe permitir regresar a `/` de forma clara.
- La URL `/academy` debe poder abrirse directamente, recargarse y compartirse; comprueba el botón Atrás del navegador. No fuerces el paso por la intro en visitas directas.
- El portal es parte de la landing comercial, no una pantalla de login ni un selector de roles de la aplicación Angular.

## 3. Concepto creativo: el movimiento nos conecta
Diseña una entrada cinematográfica, premium, contemporánea y emocional. Debe transmitir el ritmo y la energía del baile con la claridad de un producto tecnológico serio. Evita la estética de discoteca, las plantillas SaaS genéricas, el exceso de neón y los efectos que distraen de la elección.

Utiliza el logo real de Danzi, sin redibujarlo ni deformarlo. Extrae los tokens de color y tipografía de la landing actual. Si encaja con la marca, utiliza el fondo profundo `#1a1a2e`, acentos violetas y luces ambientales suaves. Mantén coherencia con Academy; los colores concretos son orientativos, no una obligación de sustituir la identidad existente.

### Composición propuesta
- Pantalla de entrada de altura mínima `100svh`, con contenido centrado y adaptable. En móvil, permitir scroll natural.
- Logo Danzi protagonista, con suficiente espacio negativo.
- Una frase de marca breve, seguida de una descripción de una línea.
- Dos tarjetas de producto con jerarquía clara, en dos columnas en escritorio y apiladas en móvil.
- Academy: tarjeta activa, contraste y CTA prominentes, iconografía o visual relacionado con gestión y enseñanza.
- Student: tarjeta atractiva pero secundaria, con estado de próxima disponibilidad; no aplicar opacidad tan baja que dificulte la lectura.
- Footer discreto con enlaces legales existentes, si los hay. No inventar redes, testimonios, métricas ni sellos.

### Copy propuesto (español)
**Titular:** El baile nos mueve. La tecnología nos conecta.

**Subtítulo:** Un ecosistema diseñado para quienes enseñan, aprenden y viven el baile.

**Danzi Academy**
Para academias y profesores de baile.
Organiza tus alumnos, clases, asistencia y pagos desde un único lugar.
CTA: **Descubrir Danzi Academy** → `/academy`.

**Danzi Student (Pronto)**
Para quienes viven el baile desde la pista.
Tu experiencia como alumno, conectada en un solo lugar.
CTA deshabilitado: **Danzi Student (Pronto)**.

Puedes ajustar la redacción para que encaje con la landing, conservando el sentido, los dos nombres de producto y el texto literal `(Pronto)` en el control Student. No prometas funciones Student específicas, fechas de lanzamiento ni pagos online que no estén confirmados.

## 4. Intro y coreografía visual
La intro debe impresionar sin convertirse en una barrera. Implementa una secuencia no bloqueante con CSS y las herramientas ya disponibles en el proyecto:

| Tiempo orientativo | Acción |
| --- | --- |
| 0–250 ms | Aparece el fondo ambiental y el logo, con transición suave. |
| 200–650 ms | Entra el titular con desplazamiento vertical mínimo y fade. |
| 400–850 ms | Aparece el subtítulo. |
| 550–1100 ms | Las tarjetas aparecen escalonadamente; Academy recibe un acento visual sutil. |
| Después | Movimiento ambiental muy discreto o fondo estático; interfaz estable. |

- La animación es progresiva: el contenido debe ser visible y usable incluso si falla JavaScript. No mostrar un splash que bloquee clics, ni obligar a esperar, ni usar temporizadores para habilitar Academy.
- Usar principalmente `transform` y `opacity`; evitar animaciones de layout, filtros pesados a pantalla completa y bucles costosos.
- En hover/focus de Academy: ligera elevación, borde luminoso sutil y movimiento mínimo de flecha. En táctil, no depender de hover.
- Al pulsar Academy, transición breve opcional (150–250 ms) si el framework ya permite hacerlo de forma segura; navegación inmediata si no. No añadir retraso artificial ni romper historial.
- No reproducir audio automáticamente. Si ya hay un vídeo de marca adecuado y con licencia, puede usarse como fondo opcional con poster, muted, playsinline y carga diferida; preferir un fondo ligero con CSS/SVG y no introducir vídeo pesado por defecto.
- Respetar `prefers-reduced-motion`: mostrar directamente el estado final, sin parallax ni movimiento continuo. Evitar flashes y ofrecer control de pausa si se introduce movimiento automático prolongado.
- No instalar librerías de animación salvo necesidad justificada; priorizar CSS nativo.

## 5. Componentes y comportamiento
Adapta los nombres a las convenciones del repositorio. Una posible división es `ProductGateway`, `ProductCard` y `BrandIntro`. Evita abstracciones innecesarias.

Academy debe ser un enlace semántico real a `/academy`, accesible por teclado, con foco visible y área táctil amplia. Si toda la tarjeta es interactiva, evita controles interactivos anidados. Student debe ser un botón nativo `disabled` o una tarjeta no interactiva con un botón nativo deshabilitado; no usar `href="#"`, no abrir modales ni simular navegación. El estado `(Pronto)` debe ser visible y comprensible sin depender del color o de un tooltip. No registrar Student como conversión ni añadir lista de espera sin aprobación.

## 6. Responsive, accesibilidad y rendimiento
- Comprobar 320, 375, 390, 768, 1024 y 1440 px; sin overflow horizontal ni contenido cortado.
- En móvil, Academy aparece primero y las dos opciones permanecen fáciles de localizar; respetar safe areas y tamaños táctiles de al menos 44 px.
- Un único H1 en el portal; jerarquía semántica, contraste WCAG AA, foco visible, textos alternativos adecuados y navegación por teclado.
- Logo y assets optimizados, reservar dimensiones para evitar CLS. No bloquear el render con imágenes, fuentes o scripts innecesarios. Objetivos orientativos en producción: LCP <= 2.5 s, CLS <= 0.1 e INP <= 200 ms; medir cuando sea posible, no inventar resultados.
- Mantener la landing indexable. No renderizar el texto comercial únicamente mediante canvas o animaciones.

## 7. SEO y analítica
- `/`: title sugerido `Danzi | El ecosistema digital del baile`; descripción que mencione Academy y que Student está en desarrollo.
- `/academy`: preservar y revisar title, description, canonical y Open Graph específicos de la landing comercial. Canonical independiente para cada página, usando el dominio real configurado, no uno inventado.
- Actualizar sitemap y enlaces internos si existen. Verificar que la configuración del hosting sirve ambas rutas correctamente.
- Si ya existe analítica, añadir eventos `product_gateway_view` y `academy_selected` siguiendo sus convenciones y consentimiento aplicable. No instalar nuevos trackers ni enviar datos personales sin aprobación.

## 8. Plan de ejecución
1. Inspeccionar la landing actual y localizar su entrada, rutas, assets, estilos, CTA y configuración de despliegue.
2. Reubicar la landing Academy en `/academy` con el mínimo cambio necesario y verificar que no hay regresiones.
3. Implementar el portal, tarjetas y animación de entrada, reutilizando la identidad visual existente.
4. Revisar móvil, accesibilidad, navegación, SEO y rendimiento.
5. Ejecutar los comandos de build, lint y tests disponibles. Añadir pruebas focalizadas si el proyecto dispone de infraestructura de testing.
6. Entregar un resumen de archivos modificados, decisiones, comandos y resultados, limitaciones y cualquier configuración de hosting pendiente. No desplegar ni comprar dominios sin petición explícita.

## 9. Criterios de aceptación
- [ ] Entrar al dominio raíz muestra el logo, una intro de marca y las dos opciones de producto.
- [ ] La intro resulta elegante, rápida y no bloquea la interacción.
- [ ] Danzi Academy es claramente seleccionable y lleva a la landing comercial existente.
- [ ] Danzi Student muestra `(Pronto)` y no puede activarse mediante ratón, teclado o toque.
- [ ] `/academy` funciona en acceso directo y recarga; Atrás vuelve al portal.
- [ ] Los CTA, enlaces, formularios y anchors existentes de Academy siguen funcionando.
- [ ] La interfaz funciona en móvil y escritorio, con foco visible y movimiento reducido.
- [ ] No se han inventado capacidades, fechas, testimonios ni precios.
- [ ] No se ha modificado la lógica de negocio, autenticación, Supabase ni la aplicación de gestión.
- [ ] Build y comprobaciones disponibles ejecutados; cualquier fallo queda documentado.

## 10. Resultado esperado
Una puerta de entrada memorable a la marca Danzi, que comunica desde el primer segundo que existen dos experiencias complementarias, pero dirige toda la conversión comercial actual a Academy. Prioriza una ejecución visual excelente, no la cantidad de efectos. Tienes libertad creativa dentro de estas restricciones: conserva el trabajo existente y no conviertas una intro en un obstáculo para conocer el producto.
