import React from 'react';
import { FlatList, View, Text } from 'react-native';
import { Message } from '../../types/chat';
import { MessageBubble } from '../MessageBubble/MessageBubble';
import { styles } from './MessageList.styles';

interface MessageListProps {
    messages: Message[];
    inverted?: boolean;
}

export const MessageList: React.FC<MessageListProps> = ({ messages, inverted = false }) => {
    const renderItem = ({ item, index }: { item: Message; index: number }) => {
        // If inverted, check previous index (visually above)
        // If normal, check next index (visually below)
        const checkIndex = inverted ? index - 1 : index + 1;
        const compareMessage = messages[checkIndex];
        const isNextSameSender = compareMessage && compareMessage.senderId === item.senderId;

        return (
            <MessageBubble
                message={item}
                isNextSameSender={!!isNextSameSender}
            />
        );
    };

    const renderEmptyState = () => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No messages yet. Say hello!</Text>
        </View>
    );

    return (
        <FlatList
            data={messages}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            contentContainerStyle={[
                styles.contentContainer,
                messages.length === 0 && { flex: 1 }
            ]}
            style={styles.container}
            ListEmptyComponent={renderEmptyState}
            inverted={inverted}
        />
    );
};
