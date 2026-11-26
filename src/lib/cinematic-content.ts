export const installationSteps = [
  [
    "Tu casa, como está hoy.",
    "Partimos de tu vivienda real: su techo, su consumo y su entorno.",
  ],
  [
    "Primero, el techo.",
    "Medimos el espacio útil, la orientación, la inclinación y las sombras.",
  ],
  [
    "Una base firme.",
    "Anclajes fijados a la estructura resistente y rieles alineados.",
  ],
  [
    "Los módulos, uno a uno.",
    "Cada módulo se asegura a los rieles con su sistema de fijación.",
  ],
  [
    "Conexión y protecciones.",
    "Cableado, protecciones, puesta a tierra e inversor, hasta tu tablero.",
  ],
  [
    "Sistema en marcha.",
    "Probamos antes de energizar y te explicamos cómo funciona.",
  ],
] as const;
export const services = [
  ["Evaluamos", "Tu consumo, tu techo, la orientación y las sombras."],
  ["Diseñamos", "La potencia, los equipos y la ubicación de cada módulo."],
  [
    "Instalamos",
    "Estructura, módulos y conexión, con pruebas antes de encender.",
  ],
  [
    "Acompañamos",
    "Te explicamos tu sistema y seguimos con mantenimiento y soporte.",
  ],
] as const;
export const cinematicAssets = {
  hero: "/cinematic/hero-maqueta.webp",
  heroAvif: "/cinematic/hero-maqueta.avif",
  heroMobile: "/cinematic/hero-maqueta-mobile.webp",
  services: "/cinematic/install-4-mobile.webp",
  caption: "Representación ilustrativa",
};
export const specs = [
  ["720 W", "Potencia nominal en condiciones estándar de prueba."],
  ["N-Type", "Celdas tipo N."],
  [
    "Bifacial",
    "Capta luz por ambas caras; su aporte depende de la instalación.",
  ],
] as const;
