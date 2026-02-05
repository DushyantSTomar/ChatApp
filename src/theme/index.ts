import { Theme } from '../types/theme';

export const colors = {
    primary: '#26A69A',
    secondary: '#40302A',
    background: '#322824',
    surface: '#40302A',
    text: '#FFFFFF',
    textSecondary: '#D7CCC8',
    border: '#5D4037',
    error: '#EF5350',
    success: '#66BB6A',
    white: '#FFFFFF',
    black: '#000000',
    // Specific UI colors
    bubbleMy: '#EFEBE9', // Very soft brown/cream
    bubbleMyText: '#3E2723', // Dark brown text
    bubbleOther: '#4E342E', // Darker brown for other's bubble
    bubbleOtherText: '#FFFFFF',
};

export const spacing = {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 40,
};

export const shadows = {
    soft: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 3,
    },
    medium: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
};

export const theme: Theme = {
    colors,
    spacing,
    shadows,
};
