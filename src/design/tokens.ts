// @generated caide-design-direction — direction "clear" (Clinical Clear).
// Regenerated when the app's design direction changes. Reference these tokens;
// do not hand-edit values. To change the look, change the direction (blueprint
// style) or remove this marker line to take ownership of the file.

export const directionId = 'clear' as const;

export type ColorTokens = {
  readonly background: string;
  readonly backgroundAlt: string;
  readonly surface: string;
  readonly surfaceRaised: string;
  readonly border: string;
  readonly textPrimary: string;
  readonly textMuted: string;
  readonly textFaint: string;
  readonly accent: string;
  readonly onAccent: string;
  readonly accentSoft: string;
  readonly success: string;
  readonly warning: string;
  readonly error: string;
};

export const palettes: { readonly light: ColorTokens; readonly dark: ColorTokens } = {
  light: {
    background: '#F6F9FA',
    backgroundAlt: '#EEF3F5',
    surface: '#FFFFFF',
    surfaceRaised: '#FFFFFF',
    border: '#DCE5E9',
    textPrimary: '#0E1D24',
    textMuted: '#4A5E68',
    textFaint: '#84959D',
    accent: '#0B7A75',
    onAccent: '#FFFFFF',
    accentSoft: '#D5E7E7',
    success: '#16824F',
    warning: '#9C6400',
    error: '#C22F3D',
  },
  dark: {
    background: '#0D1517',
    backgroundAlt: '#111B1E',
    surface: '#152124',
    surfaceRaised: '#1C2A2E',
    border: '#26373C',
    textPrimary: '#E6F0F2',
    textMuted: '#9AB0B6',
    textFaint: '#61767C',
    accent: '#3CC2B8',
    onAccent: '#0D1517',
    accentSoft: '#163837',
    success: '#49C487',
    warning: '#E8B04E',
    error: '#F2737E',
  },
};

/** The scheme this direction is designed around; the theme store starts here. */
export const defaultScheme: 'light' | 'dark' = 'light';

export const motion = {
  spring: { damping: 28, stiffness: 300, mass: 1 },
  duration: { press: 100, quick: 150, local: 220, navigation: 300 },
  easing: [0.2, 0, 0, 1] as const,
} as const;
