import {
  Dumbbell,
  Flame,
  MapPin,
  MessageCircle,
  Target,
  Trophy,
  Users,
  Zap,
} from "lucide-react";

export const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Método", href: "#metodo" },
  { label: "Instalaciones", href: "#instalaciones" },
  { label: "Horarios", href: "#horarios" },
  { label: "Ubicación", href: "#ubicacion" },
];

export const services = [
  {
    icon: Dumbbell,
    title: "Entrenamiento semi personalizado",
    text: "Planificación, seguimiento y correcciones para que entrenes con sentido y progreses de verdad.",
  },
  {
    icon: Trophy,
    title: "Fuerza e hipertrofia",
    text: "Un espacio pensado para mejorar tu cuerpo, tu rendimiento y tu confianza.",
  },
  {
    icon: Target,
    title: "Todos los niveles",
    text: "Desde principiantes hasta personas con experiencia que buscan entrenar mejor.",
  },
  {
    icon: Users,
    title: "Comunidad Savage",
    text: "Ambiente motivador, acompañamiento y una cultura de entrenamiento real.",
  },
];

export const stats = [
  { value: "+1300", label: "kg en discos" },
  { value: "14", label: "pares de mancuernas" },
  { value: "6", label: "barras olímpicas" },
  { value: "2", label: "racks completos" },
];

export const gallery = [
  "/images/espalda-pecho.jpeg",
  "/images/evan.jpeg",
  "/images/mancuernas.jpeg",
  "/images/pieza-atras.png",
  "/images/savage-salon.png",
  "/images/sillon-cuadriceps.jpeg",
];

export const highlights = [
  {
    icon: Flame,
    title: "Disciplina",
    text: "Entrenar incluso cuando la motivación no alcanza.",
  },
  {
    icon: Zap,
    title: "Progreso",
    text: "Cada sesión tiene una intención y una dirección.",
  },
  {
    icon: MessageCircle,
    title: "Asesoramiento",
    text: "Escribinos y te orientamos según tu objetivo.",
  },
  {
    icon: MapPin,
    title: "Ubicación céntrica",
    text: "Estamos en Belgrano 1316, pleno corazón de la ciudad.",
  },
];