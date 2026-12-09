import { styleRows } from "@/lib/content";

export type ColorSchemeSpec = {
  id: string;
  name: string;
  role: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  accent: string;
  accentHover: string;
  onAccent: string;
};

/**
 * Exact 4 coordinated WCAG AA color schemes shipped in Mirel (config/settings_data.json).
 */
export const colorSchemes: ColorSchemeSpec[] = [
  {
    id: "scheme-1",
    name: "Avorio",
    role: "Primary light canvas",
    background: "#FAF9F5",
    surface: "#F2EFE9",
    text: "#161615",
    muted: "#5A5852",
    border: "#DAD6CB",
    accent: "#3D5A4C",
    accentHover: "#2F473B",
    onAccent: "#FAF9F5",
  },
  {
    id: "scheme-2",
    name: "Sabbia",
    role: "Alternating editorial band",
    background: "#F2EFE9",
    surface: "#FAF9F5",
    text: "#161615",
    muted: "#5A5852",
    border: "#D2CDC0",
    accent: "#3D5A4C",
    accentHover: "#2F473B",
    onAccent: "#FAF9F5",
  },
  {
    id: "scheme-3",
    name: "Salvia",
    role: "Signature botanical anchor",
    background: "#3D5A4C",
    surface: "#486656",
    text: "#FAF9F5",
    muted: "#DCE5DE",
    border: "#62806F",
    accent: "#FAF9F5",
    accentHover: "#E9E6DC",
    onAccent: "#3D5A4C",
  },
  {
    id: "scheme-4",
    name: "Antracite",
    role: "High-contrast dark band & footer",
    background: "#161615",
    surface: "#232321",
    text: "#FAF9F5",
    muted: "#B8B5AB",
    border: "#3A3935",
    accent: "#FAF9F5",
    accentHover: "#E9E6DC",
    onAccent: "#161615",
  },
];

/**
 * Visual identity of Mirel's single included preset.
 * Hex tokens and typography match config/settings_data.json; description and target niche come from content/documentation.md.
 */
const identity: Record<string, { typefaces: string; radius: string; palette: { name: string; hex: string }[] }> = {
  Mirel: {
    typefaces: "Playfair Display, Inter and monospace",
    radius: "4px corners (circular swatches & cart badge)",
    palette: [
      { name: "Avorio", hex: "#FAF9F5" },
      { name: "Sabbia", hex: "#F2EFE9" },
      { name: "Salvia", hex: "#3D5A4C" },
      { name: "Antracite", hex: "#161615" },
    ],
  },
};

const [row] = styleRows;
const match = identity[row.name];
if (!match) throw new Error(`[style] no visual identity defined for "${row.name}"`);

export const themeStyle = { ...row, ...match };
