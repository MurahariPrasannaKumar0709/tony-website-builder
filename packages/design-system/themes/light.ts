import { colors } from '../tokens/colors';

export const lightTheme = {
  colors: {
    background: colors.white,
    foreground: colors.zinc[950],
    
    primary: {
      DEFAULT: colors.indigo[600],
      foreground: colors.white,
      hover: colors.indigo[700],
    },
    
    secondary: {
      DEFAULT: colors.zinc[100],
      foreground: colors.zinc[900],
      hover: colors.zinc[200],
    },
    
    muted: {
      DEFAULT: colors.zinc[100],
      foreground: colors.zinc[500],
    },
    
    border: colors.zinc[200],
    input: colors.zinc[200],
    ring: colors.indigo[600],
  }
};
