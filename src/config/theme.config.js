/**
 * Centralized Theme & Design Token Configuration — COLOR NOVA
 * 70% Neutrals (#FFFFFF, #F5F6FA, #101426, #667085)
 * 20% Brand (#6B35DB, #087CF0, #F22A91)
 * 10% Vibrant Gradients (--gradient-brand, --gradient-cta)
 */
export const themeConfig = {
  colors: {
    primary: '#6B35DB',
    secondary: '#087CF0',
    accent: '#F22A91',
    text: '#101426',
    muted: '#667085',
    background: '#FFFFFF',
    surface: '#F5F6FA',
    border: '#E4E7EC',
    footer: '#101426',
    ribbon: ['#00C6F7', '#245BFF', '#711BDB', '#E600A9', '#FF3D57', '#FF9D00', '#FFD500'],
  },
  gradients: {
    brand: 'linear-gradient(110deg, #00C6F7, #245BFF, #711BDB, #E600A9, #FF3D57, #FF9D00, #FFD500)',
    cta: 'linear-gradient(110deg, #6B35DB, #087CF0)',
  },
  typography: {
    display: "'Anton', sans-serif",
    body: "'Inter', sans-serif",
    handwritten: "'Caveat', cursive",
    mono: "'JetBrains Mono', monospace",
  },
  motion: {
    easeEditorial: [0.22, 1, 0.36, 1],
    springGentle: { type: 'spring', stiffness: 220, damping: 26 },
    springSnappy: { type: 'spring', stiffness: 360, damping: 30 },
  },
};
