import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Dimensions } from 'react-native';
import { theme } from '../../theme';

const { width } = Dimensions.get('window');

const SkeletonItem = () => {
    const opacity = useRef(new Animated.Value(0.3)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(opacity, {
                    toValue: 0.7,
                    duration: 800,
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 0.3,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, [opacity]);

    return (
        <View style={styles.container}>
            <Animated.View style={[styles.avatar, { opacity }]} />
            <View style={styles.content}>
                <Animated.View style={[styles.line, { width: '60%', height: 16, marginBottom: 8, opacity }]} />
                <Animated.View style={[styles.line, { width: '80%', height: 12, opacity }]} />
            </View>
        </View>
    );
};

export const ChatListSkeleton = () => {
    return (
        <View style={styles.listContainer}>
            {Array.from({ length: 10 }).map((_, index) => (
                <SkeletonItem key={index} />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    listContainer: {
        flex: 1,
        paddingTop: 10,
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.m,
        marginBottom: theme.spacing.s,
        marginHorizontal: theme.spacing.m,
        backgroundColor: theme.colors.surface,
        borderRadius: 16,
        ...theme.shadows.soft,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 24,
        backgroundColor: theme.colors.border,
        marginRight: theme.spacing.m,
    },
    content: {
        flex: 1,
    },
    line: {
        backgroundColor: theme.colors.border,
        borderRadius: 4,
    },
});
