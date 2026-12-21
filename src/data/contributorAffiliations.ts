// Artwork ratios and optical sizing from BUILD.Store PR #392.
export type Affiliation = {
  name: string;
  logo: string;
  aspect: number;
  nudgeY?: number;
};

export const AFFILIATIONS: readonly Affiliation[] = [
  { name: "Microsoft", logo: "microsoft", aspect: 4.689 },
  { name: "Amazon", logo: "amazon", aspect: 5.115, nudgeY: 0.2 },
  { name: "Caltech", logo: "caltech", aspect: 4.149 },
  { name: "Cal Berkeley", logo: "berkeley", aspect: 3.183 },
  { name: "Smithsonian", logo: "smithsonian", aspect: 6.741 },
  { name: "Columbia Records", logo: "columbia-records", aspect: 7.143 },
  { name: "WebMD", logo: "webmd", aspect: 4.393 },
  { name: "Complex", logo: "complex", aspect: 3.883 },
];

const LOGO_AREA = 2300
const LOGO_MAX_WIDTH = 124

export function logoSize(aspect: number): { width: number; height: number } {
  let height = Math.sqrt(LOGO_AREA / aspect);
  let width = height * aspect;
  if (width > LOGO_MAX_WIDTH) {
    width = LOGO_MAX_WIDTH;
    height = width / aspect;
  }
  return { width: Math.round(width * 10) / 10, height: Math.round(height * 10) / 10 };
}
