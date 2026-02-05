import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { theme } from '../theme';
import { styles } from './Loader.styles';

interface LoaderProps {
    color?: string;
    size?: 'small' | 'large';
}

export const Loader: React.FC<LoaderProps> = ({
    color = theme.colors.primary,
    size = 'large'
}) => {
    return (
        <View style={styles.container}>
            <ActivityIndicator size={size} color={color} />
        </View>
    );
};


