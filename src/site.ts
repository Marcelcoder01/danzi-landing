import { webUrl } from "./web-url.mjs";

export const CONTACT_EMAIL = "info@danzi-app.com";
const DEMO_SUBJECT = "Quiero una demo de Danzi";
const DEMO_MESSAGE =
  "Hola, equipo de Danzi:\n\nMe gustaría ver una demo para mi academia o mis clases de baile.\n\n¡Gracias!";
export const DEMO_LINK = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(DEMO_SUBJECT)}&body=${encodeURIComponent(DEMO_MESSAGE)}`;
export const APP_URL = webUrl(import.meta.env.PUBLIC_APP_URL)?.href;

export const DEMO_LABEL = "Solicitar una demo";

export const NAV_LINKS = [
  { href: "#funcionalidades", label: "Funcionalidades" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#preguntas", label: "Preguntas frecuentes" },
];

export const LEGAL_LINKS = [
  { url: webUrl(import.meta.env.PUBLIC_PRIVACY_URL), label: "Privacidad" },
  { url: webUrl(import.meta.env.PUBLIC_LEGAL_URL), label: "Aviso legal" },
];

export const PROBLEMS = [
  {
    icon: "people",
    title: "Alumnos en varias listas",
    description:
      "Reúne las fichas y matrículas que hoy tienes repartidas entre hojas de cálculo, mensajes y papel.",
  },
  {
    icon: "wallet",
    title: "Cuotas por revisar",
    description:
      "Registra los pagos que recibes y consulta qué mensualidades quedan pendientes en Caja.",
  },
  {
    icon: "calendar",
    title: "Horarios que cambian",
    description:
      "Consulta los horarios de tus grupos y pasa lista en cada sesión desde el mismo lugar.",
  },
] as const;

export const FEATURES = [
  {
    icon: "people",
    title: "Alumnos",
    description:
      "Crea fichas, actualiza sus datos y encuentra las matrículas de cada alumno.",
  },
  {
    icon: "calendar",
    title: "Clases y horarios",
    description:
      "Organiza grupos, niveles y sesiones, y consulta tus horarios en el calendario.",
  },
  {
    icon: "wallet",
    title: "Pagos y caja",
    description:
      "Registra los pagos que ya has recibido y revisa las cuotas pendientes.",
  },
  {
    icon: "check",
    title: "Asistencia",
    description: "Pasa lista por sesión y consulta el historial de asistencia.",
  },
  {
    icon: "dashboard",
    title: "Panel principal",
    description:
      "Consulta alumnos, clases activas, ingresos registrados y asistencia de un vistazo.",
  },
  {
    icon: "team",
    title: "Equipo",
    description:
      "Como propietario de la academia, invita a administradores y gestiona su acceso.",
  },
] as const;

export const SETUP_STEPS = [
  {
    icon: "studio",
    title: "Configura tu academia",
    description:
      "Una vez tengas acceso, crea el espacio para tu escuela o tus clases.",
  },
  {
    icon: "people",
    title: "Añade alumnos y clases",
    description:
      "Crea fichas, define tus horarios y matricula a tus alumnos en sus grupos.",
  },
  {
    icon: "dashboard",
    title: "Gestiona el día a día",
    description:
      "Pasa lista, registra pagos y revisa cómo va tu academia desde el panel.",
  },
] as const;

export const QUESTIONS = [
  {
    question: "¿Danzi sirve para profesores independientes?",
    answer:
      "Sí. Puedes crear un espacio para tus clases y gestionar tus grupos, alumnos, asistencia y cuotas aunque enseñes por tu cuenta.",
  },
  {
    question: "¿Puedo gestionar varias clases y grupos?",
    answer:
      "Sí. Puedes crear varias clases, asignarles niveles y horarios, y gestionar las matrículas de cada grupo.",
  },
  {
    question: "¿Puedo registrar pagos de mis alumnos?",
    answer:
      "Sí. Una vez recibido el pago por Bizum, efectivo o transferencia, lo registras manualmente en Danzi. En Caja puedes consultar los pagos registrados y las cuotas pendientes.",
  },
  {
    question: "¿Necesito que mis alumnos tengan una cuenta?",
    answer:
      "Para la gestión interna basta con que crees sus fichas en Academy. Puedes matricularlos y registrar su asistencia y sus pagos desde esas fichas.",
  },
  {
    question: "¿Cómo puedo empezar a utilizar Danzi?",
    answer:
      "Solicita una demo por correo para conocer Academy y consultar con el equipo cómo acceder.",
  },
];
