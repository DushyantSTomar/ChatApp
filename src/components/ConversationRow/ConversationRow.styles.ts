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
        ...theme.typography.h2,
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
        ...theme.typography.h2,
        flex: 1,
    },
    timestamp: {
        ...theme.typography.caption,
        fontSize: 12, // Override for smaller timestamp
        marginLeft: theme.spacing.s,
        fontWeight: '500',
    },
    messagePreview: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    messageText: {
        ...theme.typography.caption,
        flex: 1,
        lineHeight: 20,
    },
    unreadBadge: {
        backgroundColor: theme.colors.primary,
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: theme.spacing.s,
        paddingHorizontal: 5,
    },
    unreadText: {
        color: theme.colors.background,
        fontSize: 11,
        fontWeight: 'bold',
    },
});
