# Danzi — Brief de rediseño de la landing comercial

## 1. Misión para Codex

Actúa como Senior Product Designer, UX/UI Designer, especialista en conversión y Frontend Engineer. Revisa la landing existente de Danzi y transfórmala en una web comercial cuidada, moderna, diferenciada y coherente con el producto real. No construyas una landing genérica de SaaS ni rehagas indiscriminadamente lo que ya funciona.

Antes de editar, inspecciona el repositorio, la rama actual, los archivos de instrucciones (AGENTS.md si existe), las rutas, componentes, estilos, recursos gráficos y configuración de despliegue. Identifica qué se puede reutilizar. Presenta un plan breve y ejecuta los cambios de forma incremental. Conserva los cambios previos del usuario.

Repositorio de referencia: https://github.com/Marcelcoder01/danzi-front-app

## 2. Contexto de producto

Danzi es un SaaS especializado en la gestión de academias y profesores independientes de baile. Su propósito es reducir la carga administrativa y centralizar el día a día de una escuela, permitiendo que sus responsables dediquen más tiempo a enseñar, bailar y hacer crecer su comunidad.

La prioridad actual es consolidar Danzi Academy (gestión interna). Danzi Student existe parcialmente en el código, pero no es el foco comercial de esta fase. No anunciarlo como producto terminado ni prometer fechas.

### Capacidades observadas en el código de Academy

- Gestión de academias y profesores independientes, con contexto de organización.
- Fichas de alumnos, altas, edición y estados.
- Clases, horarios, sesiones y matrículas.
- Registro y seguimiento de asistencia.
- Registro manual de pagos, mensualidades y caja.
- Dashboard con indicadores de gestión y actividad.
- Solicitudes de acceso y matrícula.
- Gestión de administradores e invitaciones.

Estas capacidades tienen implementación en el repositorio, pero su funcionamiento completo en producción no ha sido certificado en esta revisión. Verifica las funcionalidades antes de presentarlas como disponibles. No confundir registro manual de pagos con cobro online automatizado.

Stack de referencia de la aplicación: Angular 21, TypeScript, Signals, Tailwind CSS, daisyUI, Font Awesome y Supabase. Respeta el stack real de la landing si es distinto.

## 3. Público objetivo y posicionamiento

Público principal: propietarios de academias de baile, profesores independientes y responsables administrativos de escuelas pequeñas y medianas. Incluye salsa, bachata, kizomba, danza urbana, ballet y otros estilos sin limitar el producto a uno de ellos.

Problemas que la landing debe reconocer: información dispersa entre Excel, WhatsApp y papel; dificultad para saber quién ha pagado; tiempo perdido organizando grupos y horarios; asistencia difícil de controlar; poca visibilidad del estado de la academia.

Posicionamiento: software de gestión diseñado específicamente para el mundo del baile. Cercano, profesional y sencillo. No vender un ERP complejo ni una red social de bailarines.

Propuesta central: «Menos gestión. Más baile.»

Objetivo de conversión principal: captar solicitudes de demo o acceso a la beta. Objetivo secundario: permitir que usuarios existentes accedan a la aplicación. La fase beta es una hipótesis de comunicación que debe ajustarse a la situación comercial real antes de publicar.

## 4. Dirección creativa

Combina la energía humana del baile con la claridad de un producto digital profesional. La landing debe sentirse como una marca especializada, no como una plantilla con tarjetas repetidas.

- Usa el logotipo, favicon, tipografía y tokens existentes como punto de partida. El color oscuro #1a1a2e es una referencia de identidad previa; verifica la paleta real antes de imponer colores nuevos. Aprovecha el acento violeta existente si sigue vigente.
- Propón una base clara cálida, texto oscuro, acentos violetas y una o dos secciones oscuras de contraste. Mantén contraste accesible.
- Jerarquía tipográfica fuerte, titulares breves, espacio en blanco generoso, composición editorial y alineaciones precisas. Evita exceso de degradados, sombras, bordes, glassmorphism y animaciones.
- Utiliza fotografía auténtica de baile o recursos existentes con licencia válida. No uses imágenes sin derechos ni testimonios ficticios. Si no hay recursos adecuados, prioriza capturas reales de producto y composiciones CSS.
- Las capturas deben mostrar interfaces reales con datos ficticios o anonimizados; nunca datos personales de alumnos. No simules funcionalidades inexistentes. Si falta una captura, prepara un componente reutilizable con placeholder explícito y documenta cómo sustituirlo.
- Diseña mobile-first. El producto debe verse profesional tanto en iPhone como en escritorio.

## 5. Arquitectura de la página y copy propuesto

### 5.1 Header

Logotipo Danzi. Navegación: Funcionalidades, Cómo funciona, Preguntas frecuentes. Acción secundaria «Iniciar sesión» y CTA principal «Solicitar una demo» (o «Solicitar acceso» si es el flujo real). Header limpio, menú móvil accesible. Evita enlaces sin destino.

### 5.2 Hero

Eyebrow: «Software de gestión para academias de baile».

H1: «Menos gestión. Más baile.»

Texto: «Organiza tus alumnos, clases, asistencia y pagos desde un único lugar. Danzi te ayuda a simplificar el día a día de tu academia para que puedas centrarte en lo que más te gusta: enseñar y bailar.»

CTA principal: «Solicitar una demo». Secundario: «Descubrir Danzi» (scroll a funcionalidades).

Composición sugerida: texto a la izquierda y una captura real del dashboard Academy a la derecha, en un marco sobrio. En móvil, texto y CTA antes de la captura. Puedes incorporar un pequeño detalle visual relacionado con el movimiento, sin distraer del producto.

No introducir cifras de clientes, ahorros, valoraciones o promesas de gratuidad sin evidencia.

### 5.3 Problema y transformación

Título: «Tu academia no debería depender de mil herramientas».

Explica tres situaciones reconocibles: listas dispersas, seguimiento de cuotas y organización de clases. Conecta cada problema con una solución real de Danzi. Evita exagerar o desacreditar WhatsApp y Excel.

### 5.4 Funcionalidades principales

Título: «Todo lo que necesitas para gestionar tu academia».

Utiliza una composición tipo bento moderada o bloques alternos con capturas reales. Destaca las funcionalidades por beneficio, no por arquitectura técnica.

| Funcionalidad | Copy sugerido |
|---|---|
| Alumnos | Toda la información de tus alumnos, organizada y fácil de encontrar. |
| Clases y horarios | Organiza grupos, niveles, horarios y matrículas desde un mismo espacio. |
| Asistencia | Registra quién viene a clase y consulta su historial. |
| Pagos y caja | Registra mensualidades y pagos, y consulta el estado de cobros de tu academia. |
| Dashboard | Consulta de un vistazo la actividad y los indicadores de tu escuela. |
| Equipo | Gestiona el acceso de administradores y organiza el trabajo de tu equipo. |

Prioriza visualmente alumnos, clases y pagos/asistencia. Verifica el alcance real de cada módulo antes de publicar el copy.

### 5.5 Demostración visual del producto

Título: «Tu academia, de un vistazo».

Muestra el dashboard real y, si hay recursos disponibles, vistas de alumnos, calendario, asistencia y caja. Usa pestañas accesibles o una composición estática clara. No conviertas la landing en un clon interactivo de la aplicación. No añadas librerías pesadas solo para un carrusel.

### 5.6 Para quién es Danzi

Dos perfiles diferenciados:

- Profesores independientes: organiza tus grupos, alumnos y mensualidades sin complicaciones.
- Academias de baile: centraliza la gestión de tu escuela y coordina el trabajo de tus administradores.

### 5.7 Cómo funciona

Tres pasos: configura tu academia; añade alumnos y clases; gestiona tu actividad diaria. Si el acceso requiere invitación o demo, refleja esa condición y no prometas registro inmediato.

### 5.8 Preguntas frecuentes

Incluye respuestas breves, basadas en hechos verificados:

- ¿Danzi sirve para profesores independientes?
- ¿Puedo gestionar varias clases y grupos?
- ¿Puedo registrar pagos de mis alumnos? (aclarar que se registran manualmente si ese es el alcance actual).
- ¿Necesito que mis alumnos tengan una cuenta? (no para la gestión interna mediante fichas manuales).
- ¿Cómo puedo empezar a utilizar Danzi?

No inventar precios, soporte 24/7, importaciones automáticas, disponibilidad de aplicaciones nativas ni certificaciones de seguridad. No destacar Student en esta fase; si se menciona, hacerlo únicamente como evolución futura sin compromisos.

### 5.9 CTA final y footer

Título: «Dedica menos tiempo a gestionar y más tiempo a bailar».

Texto: «Descubre cómo Danzi puede ayudarte a organizar tu academia.»

CTA: «Solicitar una demo».

Footer: marca, navegación, acceso a la app, contacto y enlaces legales reales. Si no existen textos legales o canales de contacto, documentar el pendiente; no crear información ficticia.

## 6. Conversión y comportamiento

Mantén un CTA principal consistente. Reutiliza el mecanismo real de contacto o acceso existente. Si no existe, prepara la integración de forma aislada y documenta qué configuración falta. No inventes un correo, endpoint, envío exitoso ni alta de leads. No habilites un formulario que simule guardar datos.

Si hay formulario operativo, pide solo los datos imprescindibles: nombre, email y nombre de academia/proyecto; mensaje opcional. Incluye validación, estados de envío, error y confirmación real, y aviso de privacidad. No almacenes secretos en el cliente.

Mantén configurable la URL de acceso a Academy. No presupongas que danzi-app.com o app.danzi-app.com ya están registrados o desplegados. No modifiques DNS, Vercel, Supabase Auth ni infraestructura como parte de este rediseño.

## 7. Implementación técnica

- Respeta los componentes, convenciones y estilos existentes. Si la landing vive en el mismo Angular, aísla sus estilos y rutas de las áreas autenticadas /admin y /me. No cambies guards, autenticación, RLS, RPC ni modelos de negocio.
- Usa HTML semántico, un único H1, landmarks, enlaces reales y botones con propósito. Reutiliza componentes cuando aporten valor; evita abstracciones innecesarias.
- Optimiza imágenes (WebP/AVIF cuando proceda), dimensiones explícitas, lazy loading bajo el primer viewport. No retrases la imagen principal con lazy loading si es el elemento LCP.
- Animaciones discretas y compatibles con prefers-reduced-motion. No bloquear scroll ni navegación.
- Accesibilidad WCAG 2.2 AA como objetivo: contraste, foco visible, teclado, etiquetas, textos alternativos y menú móvil operable.
- SEO: title y description específicos, Open Graph con recursos reales, idioma es, canonical solo cuando se confirme dominio definitivo. No introducir datos estructurados de precios o reseñas inventados. Revisar indexabilidad sin alterar rutas privadas.
- Mantener dependencias mínimas. No introducir otro framework, librerías de animación o componentes externos sin necesidad justificada.
- No tocar datos reales ni ejecutar operaciones destructivas. No publicar ni hacer push sin autorización.

## 8. Criterios de aceptación

- [ ] En cinco segundos se entiende qué es Danzi, para quién es y qué problema resuelve.
- [ ] Academy es el foco; Student no se vende como terminado.
- [ ] Diseño coherente con la identidad visual existente, sin apariencia de plantilla genérica.
- [ ] Capturas y copy representan funcionalidades reales, sin datos personales ni promesas falsas.
- [ ] CTA principal funcional o bloqueo de integración claramente documentado.
- [ ] Sin desbordamiento horizontal a 320, 375, 768, 1024 y 1440 px.
- [ ] Navegación por teclado, foco, contraste y menú móvil revisados.
- [ ] SEO básico y metadatos revisados.
- [ ] Build y lint ejecutados con los scripts disponibles; reportar fallos preexistentes y nuevos por separado.
- [ ] Si hay navegador disponible, comprobar visualmente escritorio y móvil; no afirmar que se ha comprobado si no se ha hecho.
- [ ] Objetivo orientativo de rendimiento: Lighthouse >= 90 en rendimiento, accesibilidad y SEO cuando sea medible en condiciones representativas; reportar resultados reales, no garantizarlos.
- [ ] Rutas autenticadas, login y lógica de Academy/Student permanecen intactos.

## 9. Entrega esperada

Al terminar, informa de los archivos modificados, decisiones de diseño, componentes reutilizados, cambios de copy, comandos y resultados de validación, recursos pendientes, limitaciones y cualquier supuesto que requiera confirmación. Si es posible, adjunta capturas de la landing en escritorio y móvil. Prioriza una versión completa, coherente y publicable sobre acumular efectos visuales.

Principio final: Danzi debe transmitir que entiende el negocio del baile. Cada sección debe ayudar al visitante a entender el producto, confiar en él o dar el siguiente paso. Si no cumple ninguna de esas funciones, elimínala.
