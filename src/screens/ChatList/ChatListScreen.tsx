import React, { useEffect, useState } from 'react';
import { View, FlatList, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { styles } from './ChatListScreen.styles';
import { theme } from '../../theme';
import { Conversation } from '../../types/chat';
import { ConversationRow } from '../../components/ConversationRow/ConversationRow';
import { Loader } from '../../components/Loader';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { FilterBar, FilterType } from '../../components/FilterBar/FilterBar';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'ChatList'>;

const NAMES = [
    'Alice Smith', 'Bob Jones', 'Charlie Brown', 'David Wilson', 'Eve Miller',
    'Frank Davis', 'Grace Lee', 'Heidi White', 'Ivan Clark', 'Judy Hall',
    'Mallory Scott', 'Niaj Patel', 'Olivia Green', 'Peggy Young', 'Rupert King',
    'Sybil Baker', 'Trent Hill', 'Victor Adams', 'Walter Nelson', 'Zara Cole'
];

const MESSAGES = [
    'Hey, how are you?', 'Are we still on for lunch?', 'Can you review this PR?',
    'Meeting at 2 PM.', 'Happy Birthday!', 'Did you see the new design?',
    'Call me when you can.', 'On my way!', 'Thanks a lot.', 'Let’s catch up soon.',
    'Please approve the request.', 'What do you think?', 'Sounds good to me.'
];

const generateMockConversations = (count: number): Conversation[] => {
    return Array.from({ length: count }).map((_, index) => {
        const isGroup = Math.random() > 0.8; // 20% chance of being a group
        const name = isGroup
            ? `Group Project ${index}`
            : NAMES[Math.floor(Math.random() * NAMES.length)];

        const message = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
        const hour = Math.floor(Math.random() * 12) + 1;
        const minute = Math.floor(Math.random() * 60).toString().padStart(2, '0');
        const ampm = Math.random() > 0.5 ? 'AM' : 'PM';

        return {
            id: index.toString(),
            user: { id: `u${index}`, name: name, avatar: undefined },
            lastMessage: message,
            timestamp: `${hour}:${minute} ${ampm}`,
            unreadCount: Math.random() > 0.7 ? Math.floor(Math.random() * 5) + 1 : 0,
            isGroup: isGroup,
        };
    });
};

export const ChatListScreen: React.FC = () => {
    const navigation = useNavigation<NavigationProp>();
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState<FilterType>('All');

    useEffect(() => {
        // Simulate network delay
        const timer = setTimeout(() => {
            setConversations(generateMockConversations(50));
            setLoading(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    const handlePress = (item: Conversation) => {
        navigation.navigate('ChatDetail', { chatId: item.id, name: item.user.name });
    };

    const filteredConversations = conversations.filter(item => {
        // 1. Filter by Search Query
        const query = searchQuery.toLowerCase();
        const matchesSearch = item.user.name.toLowerCase().includes(query) ||
            item.lastMessage.toLowerCase().includes(query);

        if (!matchesSearch) return false;

        // 2. Filter by Active Filter
        if (activeFilter === 'Unread') {
            return (item.unreadCount || 0) > 0;
        }
        if (activeFilter === 'Groups') {
            return item.isGroup === true;
        }

        return true; // 'All'
    });

    const renderItem = ({ item }: { item: Conversation }) => (
        <ConversationRow item={item} onPress={handlePress} />
    );

    const renderEmptyState = () => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
                {searchQuery ? 'No results found' : 'No chats found'}
            </Text>
            <Text style={styles.emptySubtext}>
                {searchQuery
                    ? 'Try a different search term'
                    : `No conversations in "${activeFilter}"`}
            </Text>
        </View>
    );

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <Loader />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={{
                zIndex: 10,
                backgroundColor: theme.colors.background,
                // Soft shadow for "Sticky" feel over list
                ...theme.shadows.medium,
            }}>
                <SearchBar
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    onClear={() => setSearchQuery('')}
                    placeholder="Search chats"
                />
                <FilterBar
                    activeFilter={activeFilter}
                    onFilterChange={setActiveFilter}
                />
            </View>
            <FlatList
                data={filteredConversations}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                contentContainerStyle={[
                    styles.listContent,
                    filteredConversations.length === 0 && { flex: 1 }
                ]}
                ListEmptyComponent={renderEmptyState}
                initialNumToRender={10}
                maxToRenderPerBatch={10}
                windowSize={5}
                removeClippedSubviews={true}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            />
        </View>
    );
};
