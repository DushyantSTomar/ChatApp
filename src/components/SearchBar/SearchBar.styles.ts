import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

export const styles = StyleSheet.create({
    container: {
        paddingHorizontal: theme.spacing.m,
        paddingVertical: theme.spacing.s,
        backgroundColor: theme.colors.background, // Match screen background
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        borderRadius: 24, // Pill shape
        paddingHorizontal: theme.spacing.m,
        height: 48,
        // Shadows
        ...theme.shadows.soft,
    },
    input: {
        flex: 1,
        color: theme.colors.text,
        fontSize: 16,
        marginLeft: theme.spacing.s,
        paddingVertical: 0, // Reset default padding
    },
    clearButton: {
        padding: theme.spacing.xs,
    },
    clearText: {
        color: theme.colors.textSecondary,
        fontSize: 18,
        fontWeight: 'bold',
    },
});
