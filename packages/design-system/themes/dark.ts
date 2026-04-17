import { colors } from '../tokens/colors';

export const darkTheme = {
  colors: {
    background: colors.zinc[950],
    foreground: colors.zinc[50],
    
    primary: {
      DEFAULT: colors.indigo[500],
      foreground: colors.white,
      hover: colors.indigo[600],
    },
    
    secondary: {
      DEFAULT: colors.zinc[800],
      foreground: colors.zinc[50],
      hover: colors.zinc[700],
    },
    
    muted: {
      DEFAULT: colors.zinc[800],
      foreground: colors.zinc[400],
    },
    
    border: colors.zinc[800],
    input: colors.zinc[800],
    ring: colors.indigo[500],
  }
};
