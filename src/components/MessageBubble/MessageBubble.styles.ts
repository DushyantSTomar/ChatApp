import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

export const styles = StyleSheet.create({
    container: {
        maxWidth: '75%', // Auto-size, but capped
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20, // Default roundness
        marginBottom: theme.spacing.s, // Default large spacing (12px)
        // Shadows
        ...theme.shadows.soft,
    },
    groupedBubble: {
        marginBottom: 2, // Tight spacing for grouped messages
    },
    myMessage: {
        alignSelf: 'flex-end',
        backgroundColor: theme.colors.primary, // Accent color
        borderBottomRightRadius: 2, // Sharp corner for sender
        borderRadius: 16, // Slightly less round overall
    },
    theirMessage: {
        alignSelf: 'flex-start',
        backgroundColor: theme.colors.surface, // Dark gray
        borderBottomLeftRadius: 2, // Sharp corner for receiver
        borderRadius: 20, // Softer shape
    },
    text: {
        ...theme.typography.body,
        fontSize: 16,
        lineHeight: 24, // Improved readability
    },
    myMessageText: {
        color: theme.colors.background, // Contrast on accent
    },
    theirMessageText: {
        color: theme.colors.text, // Text on surface
    },
    timestamp: {
        ...theme.typography.caption,
        fontSize: 10,
        marginTop: 4,
        alignSelf: 'flex-end',
        opacity: 0.7, // Subtle
    },
    myTimestamp: {
        color: theme.colors.background,
        opacity: 0.8,
    },
    theirTimestamp: {
        color: theme.colors.textSecondary,
    },
});
