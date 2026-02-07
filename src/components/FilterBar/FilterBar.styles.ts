import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

export const styles = StyleSheet.create({
    container: {
        paddingVertical: theme.spacing.s,
        backgroundColor: theme.colors.background,
    },
    scrollContent: {
        paddingHorizontal: theme.spacing.m,
    },
    chip: {
        paddingHorizontal: theme.spacing.m,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: theme.colors.surface,
        marginRight: theme.spacing.s,
    },
    activeChip: {
        backgroundColor: theme.colors.primary, // Highlight color
        borderColor: theme.colors.primary,
    },
    chipText: {
        ...theme.typography.caption,
        fontWeight: '600',
    },
    activeChipText: {
        color: '#000000', // Dark text on teal accent for contrast
        fontWeight: 'bold',
    },
});
