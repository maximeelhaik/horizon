/**
 * GRAPHIC CONFIGURATION
 * Design tokens, colors, and typography for the Horizon brand.
 */
export const GRAPHIC_CONFIG = {
  colors: {
    white: "#FFFFFF",
    black: "#0A0A0A",
    gray: {
      100: "#F5F5F5",
      200: "#E7E7E7",
      300: "#999999",
      800: "#1A1A1A",
    },
    accent: "#dad0beff", // Warm stone/linen accent
    textSecondary: "#dad0beff", // Muted version of accent for secondary text
  },
  fonts: {
    primary: '"Inter", system-ui, sans-serif',
    secondary: '"Fragment Mono", monospace',
  },
  animations: {
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    spring: { type: "spring", stiffness: 100, damping: 20 },
  }
};
