// Grade conversion utilities
// V-scale (0–17): most widely used bouldering scale
// Store grade as { scale: 'vscale' | 'color' | 'font', value: string }
// normalizedGrade: numeric V-scale equivalent for charting

export interface Grade {
  scale: 'vscale' | 'color' | 'font';
  value: string;
}

// Map common gym colors to approximate V-grade equivalents
const colorToVGrade: Record<string, number> = {
  'white': 0,
  'yellow': 1,
  'orange': 2,
  'green': 3,
  'blue': 4,
  'purple': 5,
  'pink': 6,
  'red': 7,
  'black': 8,
  'gray': 9,
};

// Font scale to V-grade (approximate)
const fontToVGrade: Record<string, number> = {
  '1': 1, '2': 2, '3': 3, '4': 4,
  '5': 5, '6A': 6, '6B': 7, '6C': 8,
  '7A': 8, '7B': 9, '7C': 10,
  '8A': 11, '8B': 12, '8C': 13,
  '9A': 14,
};

export function normalizeGrade(grade: Grade): number | null {
  switch (grade.scale) {
    case 'vscale': {
      const num = parseInt(grade.value.replace(/^V/i, ''), 10);
      if (isNaN(num) || num < 0) return null;
      return Math.min(num, 17);
    }
    case 'color': {
      const lower = grade.value.toLowerCase();
      return colorToVGrade[lower] ?? null;
    }
    case 'font': {
      return fontToVGrade[grade.value] ?? null;
    }
    default:
      return null;
  }
}

export function gradeLabel(grade: Grade): string {
  switch (grade.scale) {
    case 'vscale':
      return grade.value.startsWith('V') ? grade.value : `V${grade.value}`;
    case 'color':
      return grade.value;
    case 'font':
      return `Font ${grade.value}`;
    default:
      return grade.value;
  }
}

export const V_GRADES = Array.from({ length: 18 }, (_, i) => ({
  scale: 'vscale' as const,
  value: `V${i}`,
  label: `V${i}`,
  normalized: i,
}));
