/** Accent color themes for the Preferred CV/Resume templates only. Each
 * preset supplies an accent + a tinted "chip" pair (for badges) + a stripe
 * color + a subtly-tinted page background, for both light and dark mode -
 * the neutral text/sub/rule tones stay fixed per template (matching the
 * reference designs) so body text always stays readable regardless of hue. */
export interface PreferredPalette {
  id: string
  name: string
  light: { accent: string; chipBg: string; chipTx: string; stripe: string; paper: string }
  dark: { accent: string; chipBg: string; chipTx: string; stripe: string; paper: string }
}

export const PREFERRED_PALETTES: PreferredPalette[] = [
  {
    id: 'mono',
    name: 'Black & White',
    light: { accent: '#000000', chipBg: '#F3F4F6', chipTx: '#111827', stripe: '#000000', paper: '#FFFFFF' },
    dark: { accent: '#FFFFFF', chipBg: '#1F2937', chipTx: '#F9FAFB', stripe: '#FFFFFF', paper: '#0A0A0A' },
  },
  {
    id: 'teal',
    name: 'Teal',
    light: { accent: '#0D9488', chipBg: '#CCFBF1', chipTx: '#0F766E', stripe: '#0D9488', paper: '#F7FEFD' },
    dark: { accent: '#2DD4BF', chipBg: '#14312E', chipTx: '#4ADECC', stripe: '#0D9488', paper: '#0F1A18' },
  },
  {
    id: 'forest',
    name: 'Forest Green',
    light: { accent: '#155E3E', chipBg: '#E3EDE8', chipTx: '#155E3E', stripe: '#155E3E', paper: '#F9F8F4' },
    dark: { accent: '#4EAD7A', chipBg: '#1B2E22', chipTx: '#6DC99A', stripe: '#4EAD7A', paper: '#101610' },
  },
  {
    id: 'blue',
    name: 'Blue',
    light: { accent: '#1D4ED8', chipBg: '#DBEAFE', chipTx: '#1D4ED8', stripe: '#1D4ED8', paper: '#F7FAFF' },
    dark: { accent: '#60A5FA', chipBg: '#152A4A', chipTx: '#93C5FD', stripe: '#60A5FA', paper: '#0C1220' },
  },
  {
    id: 'indigo',
    name: 'Indigo',
    light: { accent: '#4338CA', chipBg: '#E0E7FF', chipTx: '#4338CA', stripe: '#4338CA', paper: '#F8F8FF' },
    dark: { accent: '#818CF8', chipBg: '#221F4A', chipTx: '#C7D2FE', stripe: '#818CF8', paper: '#11101F' },
  },
  {
    id: 'purple',
    name: 'Purple',
    light: { accent: '#7E22CE', chipBg: '#F3E8FF', chipTx: '#7E22CE', stripe: '#7E22CE', paper: '#FBF7FE' },
    dark: { accent: '#C084FC', chipBg: '#2E1E42', chipTx: '#E9D5FF', stripe: '#C084FC', paper: '#160F20' },
  },
  {
    id: 'rose',
    name: 'Rose',
    light: { accent: '#BE123C', chipBg: '#FFE4E6', chipTx: '#BE123C', stripe: '#BE123C', paper: '#FFF8F8' },
    dark: { accent: '#FB7185', chipBg: '#3A1620', chipTx: '#FECDD3', stripe: '#FB7185', paper: '#1C1013' },
  },
  {
    id: 'amber',
    name: 'Amber',
    light: { accent: '#B45309', chipBg: '#FEF3C7', chipTx: '#92400E', stripe: '#B45309', paper: '#FFFCF5' },
    dark: { accent: '#FBBF24', chipBg: '#3A2A0F', chipTx: '#FDE68A', stripe: '#FBBF24', paper: '#1C160B' },
  },
  {
    id: 'crimson',
    name: 'Crimson',
    light: { accent: '#B91C1C', chipBg: '#FEE2E2', chipTx: '#B91C1C', stripe: '#B91C1C', paper: '#FFF9F9' },
    dark: { accent: '#F87171', chipBg: '#3A1717', chipTx: '#FECACA', stripe: '#F87171', paper: '#1C1010' },
  },
  {
    id: 'slate',
    name: 'Slate',
    light: { accent: '#334155', chipBg: '#E2E8F0', chipTx: '#334155', stripe: '#334155', paper: '#F8FAFC' },
    dark: { accent: '#94A3B8', chipBg: '#1E293B', chipTx: '#CBD5E1', stripe: '#94A3B8', paper: '#0D1420' },
  },
  {
    id: 'cyan',
    name: 'Cyan',
    light: { accent: '#0E7490', chipBg: '#CFFAFE', chipTx: '#0E7490', stripe: '#0E7490', paper: '#F5FDFE' },
    dark: { accent: '#22D3EE', chipBg: '#123339', chipTx: '#A5F3FC', stripe: '#22D3EE', paper: '#0B1A1D' },
  },
]

export const DEFAULT_PREFERRED_PALETTE_ID = 'mono'
