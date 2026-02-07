import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { styles } from './MessageInput.styles';
import { theme } from '../../theme';

interface MessageInputProps {
    onSend: (text: string) => void;
    isSending?: boolean;
}

export const MessageInput: React.FC<MessageInputProps> = ({ onSend, isSending = false }) => {
    const [text, setText] = useState('');

    const handleSend = () => {
        if (text.trim() && !isSending) {
            onSend(text.trim());
            setText('');
        }
    };

    const isDisabled = text.trim().length === 0 || isSending;

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Type a message"
                placeholderTextColor={theme.colors.textSecondary}
                value={text}
                onChangeText={setText}
                multiline
                editable={!isSending}
            />
            <TouchableOpacity
                style={[styles.sendButton, isDisabled && styles.disabledButton]}
                onPress={handleSend}
                disabled={isDisabled}
            >
                {isSending ? (
                    <ActivityIndicator size="small" color={theme.colors.white} />
                ) : (
                    <Text style={[styles.sendButtonText, isDisabled && styles.disabledButtonText]}>Send</Text>
                )}
            </TouchableOpacity>
        </View>
    );
};
