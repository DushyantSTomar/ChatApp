import React from 'react';
import { View, Text } from 'react-native';
import { Message } from '../../types/chat';
import { styles } from './MessageBubble.styles';

interface MessageBubbleProps {
    message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
    const isMyMessage = message.isMyMessage;

    return (
        <View style={[
            styles.container,
            isMyMessage ? styles.myMessage : styles.theirMessage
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
