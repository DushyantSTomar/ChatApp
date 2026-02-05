import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        padding: theme.spacing.m,
        backgroundColor: theme.colors.surface,
        borderRadius: 16,
        marginHorizontal: theme.spacing.m,
        marginBottom: theme.spacing.m, // Increased vertical spacing for better separation
        alignItems: 'center',
        // Shadows
        ...theme.shadows.soft,
    },
    avatarPlaceholder: {
        width: 60,
        height: 60,
        borderRadius: 24, // Optimized squircle radius
        backgroundColor: theme.colors.background,
        marginRight: theme.spacing.m,
        borderWidth: 1.5, // Slightly more pronounced border
        borderColor: theme.colors.border,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    avatarText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: theme.colors.primary,
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: theme.spacing.xs,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.text,
        flex: 1,
    },
    timestamp: {
        fontSize: 12,
        color: theme.colors.textSecondary,
        marginLeft: theme.spacing.s,
        fontWeight: '500',
    },
    messagePreview: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    messageText: {
        fontSize: 14,
        color: theme.colors.textSecondary,
        flex: 1,
        lineHeight: 20,
    },
    unreadBadge: {
        backgroundColor: theme.colors.primary,
        borderRadius: 12,
        minWidth: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: theme.spacing.s,
        paddingHorizontal: 6,
    },
    unreadText: {
        color: theme.colors.background,
        fontSize: 11,
        fontWeight: 'bold',
    },
});
