import { Theme } from '../types/theme';

export const colors = {
    // Premium Dark background (Soft, not pure black) - Warm Dark Grey
    background: '#121212',
    surface: '#1E1E1E', // Slightly lighter for cards

    // Primary Accent - Keeping the Teal vibe but refined
    primary: '#1ED5B6',
    secondary: '#2C2C2C',

    // High Contrast Text
    text: '#FFFFFF',
    textSecondary: '#B0B0B0',

    // UI Elements
    border: '#2C2C2C',
    error: '#CF6679',
    success: '#66BB6A',
    white: '#FFFFFF',
    black: '#000000',

    // Chat Bubbles
    bubbleMy: '#26A69A', // Muted Teal for my messages
    bubbleMyText: '#FFFFFF',
    bubbleOther: '#2C2C2C', // Dark Grey for others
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

export const typography = {
    h1: {
        fontSize: 24,
        fontWeight: 'bold' as const,
        color: colors.text,
    },
    h2: {
        fontSize: 18,
        fontWeight: '600' as const,
        color: colors.text,
    },
    body: {
        fontSize: 16,
        fontWeight: 'normal' as const,
        color: colors.text,
    },
    caption: {
        fontSize: 14,
        fontWeight: 'normal' as const,
        color: colors.textSecondary,
    },
};

export const shadows = {
    soft: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 2,
    },
    medium: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        elevation: 5,
    },
};

export const theme: Theme = {
    colors,
    spacing,
    shadows,
    typography,
};
