import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        padding: theme.spacing.s,
        backgroundColor: 'transparent',
        alignItems: 'center',
        marginBottom: theme.spacing.s,
        marginHorizontal: theme.spacing.m,
    },
    input: {
        flex: 1,
        backgroundColor: theme.colors.surface,
        borderRadius: 24,
        paddingHorizontal: theme.spacing.m,
        paddingVertical: 12, // Comfortable touch area
        marginRight: theme.spacing.s,
        fontSize: 16,
        color: theme.colors.text,
        maxHeight: 100,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)', // Subtle border
        // Shadows
        ...theme.shadows.medium,
    },
    sendButton: {
        backgroundColor: theme.colors.primary,
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        // Shadows
        ...theme.shadows.medium,
    },
    disabledButton: {
        backgroundColor: theme.colors.surface,
        opacity: 0.5,
    },
    sendButtonText: {
        color: theme.colors.black, // Dark text on teal accent (High Contrast)
        fontWeight: 'bold',
        fontSize: 12,
    },
    disabledButtonText: {
        color: theme.colors.textSecondary, // Light gray on dark surface
    },
});
