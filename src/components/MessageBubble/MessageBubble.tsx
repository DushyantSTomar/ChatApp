import React from 'react';
import { View, Text } from 'react-native';
import { Message } from '../../types/chat';
import { styles } from './MessageBubble.styles';

interface MessageBubbleProps {
    message: Message;
    isNextSameSender?: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isNextSameSender }) => {
    const isMyMessage = message.isMyMessage;

    return (
        <View style={[
            styles.container,
            isMyMessage ? styles.myMessage : styles.theirMessage,
            isNextSameSender && styles.groupedBubble // Tight spacing if grouped
        ]}>
            <Text style={[
                styles.text,
                isMyMessage ? styles.myMessageText : styles.theirMessageText
            ]}>
                {message.text}
            </Text>
            <Text style={[
                styles.timestamp,
                isMyMessage ? styles.myTimestamp : styles.theirTimestamp
            ]}>
                {message.timestamp}
            </Text>
        </View>
    );
};
