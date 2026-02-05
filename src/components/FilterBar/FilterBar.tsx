import React, { useRef } from 'react';
import { View, Text, ScrollView, TouchableWithoutFeedback, Animated } from 'react-native';
import { styles } from './FilterBar.styles';
import { theme } from '../../theme';

export type FilterType = 'All' | 'Unread' | 'Groups';

interface FilterBarProps {
    activeFilter: FilterType;
    onFilterChange: (filter: FilterType) => void;
}

const FILTERS: FilterType[] = ['All', 'Unread', 'Groups'];

const FilterChip: React.FC<{
    filter: FilterType;
    isActive: boolean;
    onPress: (filter: FilterType) => void;
}> = ({ filter, isActive, onPress }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.9,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            useNativeDriver: true,
        }).start();
    };

    const handlePress = () => {
        onPress(filter);
    };

    return (
        <TouchableWithoutFeedback
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={handlePress}
        >
            <Animated.View style={[
                styles.chip,
                isActive && styles.activeChip,
                { transform: [{ scale: scaleAnim }] }
            ]}>
                <Text style={[styles.chipText, isActive && styles.activeChipText]}>
                    {filter}
                </Text>
            </Animated.View>
        </TouchableWithoutFeedback>
    );
};

export const FilterBar: React.FC<FilterBarProps> = ({ activeFilter, onFilterChange }) => {
    return (
        <View style={styles.container}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {FILTERS.map((filter) => (
                    <FilterChip
                        key={filter}
                        filter={filter}
                        isActive={activeFilter === filter}
                        onPress={onFilterChange}
                    />
                ))}
            </ScrollView>
        </View>
    );
};
