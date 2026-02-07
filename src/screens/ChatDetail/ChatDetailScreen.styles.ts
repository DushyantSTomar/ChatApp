import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#181818', // Slightly lighter than header for depth
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: theme.spacing.m,
        paddingVertical: theme.spacing.s,
        backgroundColor: theme.colors.surface,
        // Remove harsh border
        borderBottomWidth: 0,
        // Soft Shadow for separation
        ...theme.shadows.medium,
        zIndex: 10,
    },
    backButton: {
        padding: theme.spacing.s,
        marginRight: theme.spacing.xs,
        borderRadius: 20, // Circular touch area
    },
    backText: {
        fontSize: 28, // Slightly larger
        color: theme.colors.primary,
        fontWeight: '300', // Thinner, more elegant arrow
        marginTop: -4,
    },
    headerAvatar: {
        width: 40,
        height: 40,
        borderRadius: 16, // Squircle match
        backgroundColor: theme.colors.background,
        marginRight: theme.spacing.m,
        borderWidth: 1.5,
        borderColor: theme.colors.surface, // Subtle border
        overflow: 'hidden',
    },
    headerName: {
        ...theme.typography.h2,
        flex: 1,
        fontSize: 18, // Enforce size
    },
    keyboardAvoiding: {
        flex: 1,
    },
});
