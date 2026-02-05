import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

export const styles = StyleSheet.create({
    container: {
        maxWidth: '80%',
        padding: theme.spacing.m,
        borderRadius: 16,
        marginBottom: theme.spacing.s,
        // Shadows
        ...theme.shadows.soft,
    },
    myMessage: {
        alignSelf: 'flex-end',
        backgroundColor: theme.colors.bubbleMy,
        borderBottomRightRadius: 2, // Slight variance corner
    },
    theirMessage: {
        alignSelf: 'flex-start',
        backgroundColor: theme.colors.bubbleOther,
        borderBottomLeftRadius: 2, // Slight variance corner
    },
    text: {
        fontSize: 16,
        lineHeight: 22,
        color: theme.colors.text,
    },
    myMessageText: {
        color: theme.colors.bubbleMyText,
    },
    theirMessageText: {
        color: theme.colors.bubbleOtherText,
    },
    timestamp: {
        fontSize: 10,
        marginTop: theme.spacing.xs,
        alignSelf: 'flex-end',
        opacity: 0.8,
    },
    myTimestamp: {
        color: theme.colors.bubbleMyText,
    },
    theirTimestamp: {
        color: theme.colors.bubbleOtherText,
    },
});
