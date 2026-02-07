import React from 'react';
import { FlatList, View, Text } from 'react-native';
import { Message } from '../../types/chat';
import { MessageBubble } from '../MessageBubble/MessageBubble';
import { styles } from './MessageList.styles';

interface MessageListProps {
    messages: Message[];
}

export const MessageList: React.FC<MessageListProps> = ({ messages }) => {
    const renderItem = ({ item, index }: { item: Message; index: number }) => {
        const nextMessage = messages[index + 1];
        const isNextSameSender = nextMessage && nextMessage.senderId === item.senderId;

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
            inverted={false} // Depending on UX preference, chat apps often use inverted lists. For now, sticking to standard.
        />
    );
};
