export interface Colors {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  error: string;
  success: string;
  white: string;
  black: string;
  bubbleMy: string;
  bubbleMyText: string;
  bubbleOther: string;
  bubbleOtherText: string;
}

export interface Spacing {
  xs: number;
  s: number;
  m: number;
  l: number;
  xl: number;
  xxl: number;
}


export interface Shadows {
  soft: {
    shadowColor: string;
    shadowOffset: { width: number; height: number };
    shadowOpacity: number;
    shadowRadius: number;
    elevation: number;
  };
  medium: {
    shadowColor: string;
    shadowOffset: { width: number; height: number };
    shadowOpacity: number;
    shadowRadius: number;
    elevation: number;
  };
}

export interface Typography {
  h1: { fontSize: number; fontWeight: 'bold' | '600' | 'normal'; color: string };
  h2: { fontSize: number; fontWeight: 'bold' | '600' | 'normal'; color: string };
  body: { fontSize: number; fontWeight: 'normal'; color: string };
  caption: { fontSize: number; fontWeight: 'normal'; color: string };
}

export interface Theme {
  colors: Colors;
  spacing: Spacing;
  shadows: Shadows;
  typography: Typography;
}
