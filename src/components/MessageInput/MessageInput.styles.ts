import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        padding: theme.spacing.s,
        backgroundColor: 'transparent',
        alignItems: 'center',
        marginBottom: theme.spacing.s,
        marginHorizontal: theme.spacing.s,
    },
    input: {
        flex: 1,
        backgroundColor: theme.colors.surface,
        borderRadius: 25,
        paddingHorizontal: theme.spacing.m,
        paddingVertical: theme.spacing.m,
        marginRight: theme.spacing.s,
        fontSize: 16,
        color: theme.colors.text,
        maxHeight: 100,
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
        color: theme.colors.black, // Dark text on teal accent
        fontWeight: 'bold',
        fontSize: 12,
    },
});
