export type ThemeId =
  | 'default'
  | 'ocean-blue'
  | 'pastel-rainbow'
  | 'sunshine-blue'
  | 'aurora-multicolor'
  | 'emerald-peach'
  | 'sunshine-amber'

export interface ThemeOption {
  id: Exclude<ThemeId, 'default'>
  name: string
  description: string
  swatches: [string, string, string, string]
}

export const THEME_STORAGE_KEY = 'srihari_ui_theme'

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ocean-blue',
    name: 'Ocean Blue Healthcare',
    description: 'Hospital-grade navy, medical blue & ice blue',
    swatches: ['#07345A', '#087DC1', '#42B9EF', '#EAF7FF'],
  },
  {
    id: 'pastel-rainbow',
    name: 'Pastel Rainbow Wellness',
    description: 'Fresh teal, lavender, coral & golden mint',
    swatches: ['#008F87', '#2475DC', '#A477E8', '#FF7866'],
  },
  {
    id: 'sunshine-blue',
    name: 'Sunshine Yellow & Sky Blue',
    description: 'Welcoming royal blue with warm sunshine yellow',
    swatches: ['#075CA8', '#1689D4', '#FFCB32', '#F5FBFF'],
  },
  {
    id: 'aurora-multicolor',
    name: 'Aurora Multicolour Wellness',
    description: 'Expressive coral, teal, lavender & pastel aurora',
    swatches: ['#008F8A', '#F36C68', '#A36BD5', '#F7C95A'],
  },
  {
    id: 'emerald-peach',
    name: 'Botanical Emerald & Peach',
    description: 'Deep emerald, soft sage mint & warm peach coral',
    swatches: ['#075B43', '#19844E', '#F26445', '#FFE0CF'],
  },
  {
    id: 'sunshine-amber',
    name: 'Sunshine Yellow & Amber',
    description: 'Bright sunshine yellow, amber orange & deep navy',
    swatches: ['#FFC928', '#F47712', '#17264F', '#FFF0B5'],
  },
]
