import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './ErrorState.styles';

interface ErrorStateProps {
    message?: string;
    onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
    message = 'Something went wrong',
    onRetry
}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>{message}</Text>
            {onRetry && (
                <TouchableOpacity style={styles.button} onPress={onRetry}>
                    <Text style={styles.buttonText}>Retry</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};


