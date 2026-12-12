export type VisualStudy = { slug: string; name: string; type: string; image: string; images: string[]; tag: string; number: string };

export const VISUAL_STUDIES: VisualStudy[] = [
  { slug: "form-001", name: "FORM / 001", type: "HEAVYWEIGHT TEE", image: "/designpics/IMG_2928.jpeg", images: ["/designpics/IMG_2928.jpeg"], tag: "CORE FORMS", number: "01" },
  { slug: "study-002", name: "STUDY / 002", type: "GRAPHIC TEE", image: "/designpics/IMG_2929.jpeg", images: ["/designpics/IMG_2929.jpeg"], tag: "GRAPHIC STUDIES", number: "02" },
  { slug: "form-003", name: "FORM / 003", type: "OVERSIZED HOODIE", image: "/designpics/IMG_2930.webp", images: ["/designpics/IMG_2930.webp"], tag: "CORE FORMS", number: "03" },
  { slug: "object-004", name: "OBJECT / 004", type: "ZIP HOODIE", image: "/designpics/IMG_2931.jpeg", images: ["/designpics/IMG_2931.jpeg"], tag: "OBJECTS IN MOTION", number: "04" },
  { slug: "study-005", name: "STUDY / 005", type: "LIMITED GRAPHIC", image: "/designpics/IMG_2932.jpeg", images: ["/designpics/IMG_2932.jpeg"], tag: "GRAPHIC STUDIES", number: "05" },
  { slug: "form-006", name: "FORM / 006", type: "CORE PIECE", image: "/designpics/IMG_2933.jpeg", images: ["/designpics/IMG_2933.jpeg"], tag: "CORE FORMS", number: "06" },
  { slug: "study-007", name: "STUDY / 007", type: "GRAPHIC PIECE", image: "/designpics/IMG_2934.jpeg", images: ["/designpics/IMG_2934.jpeg"], tag: "GRAPHIC STUDIES", number: "07" },
  { slug: "form-008", name: "FORM / 008", type: "CORE PIECE", image: "/designpics/IMG_2935.jpeg", images: ["/designpics/IMG_2935.jpeg"], tag: "CORE FORMS", number: "08" },
  { slug: "object-009", name: "OBJECT / 009", type: "CAPSULE PIECE", image: "/designpics/IMG_2936.jpeg", images: ["/designpics/IMG_2936.jpeg"], tag: "OBJECTS IN MOTION", number: "09" },
  { slug: "study-010", name: "STUDY / 010", type: "LIMITED PIECE", image: "/designpics/IMG_2937.jpeg", images: ["/designpics/IMG_2937.jpeg"], tag: "GRAPHIC STUDIES", number: "10" },
];

export function getVisualStudy(slug: string) {
  return VISUAL_STUDIES.find((study) => study.slug === slug);
}
