import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Conversation } from '../../types/chat';
import { styles } from './ConversationRow.styles';

interface ConversationRowProps {
    item: Conversation;
    onPress: (item: Conversation) => void;
}

export const ConversationRow: React.FC<ConversationRowProps> = ({ item, onPress }) => {
    const [imageError, setImageError] = useState(false);

    // Use DiceBear Adventurer avatar
    const avatarUrl = `https://api.dicebear.com/7.x/adventurer/png?seed=${encodeURIComponent(item.user.name)}`;

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map(part => part[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <TouchableOpacity style={styles.container} onPress={() => onPress(item)} activeOpacity={0.6}>
            <View style={styles.avatarPlaceholder}>
                {!imageError ? (
                    <Image
                        source={{ uri: avatarUrl }}
                        style={{ width: '100%', height: '100%' }}
                        onError={() => setImageError(true)}
                    />
                ) : (
                    <Text style={styles.avatarText}>{getInitials(item.user.name)}</Text>
                )}
            </View>

            <View style={styles.contentContainer}>
                <View style={styles.header}>
                    <Text style={styles.name} numberOfLines={1}>{item.user.name}</Text>
                    <Text style={styles.timestamp}>{item.timestamp}</Text>
                </View>

                <View style={styles.messagePreview}>
                    <Text style={styles.messageText} numberOfLines={1}>
                        {item.lastMessage}
                    </Text>
                    {item.unreadCount !== undefined && item.unreadCount > 0 && (
                        <View style={styles.unreadBadge}>
                            <Text style={styles.unreadText}>
                                {item.unreadCount > 99 ? '99+' : item.unreadCount}
                            </Text>
                        </View>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );
};
