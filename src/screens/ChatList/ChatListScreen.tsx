import React, { useEffect, useState } from 'react';
import { View, FlatList, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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

    // Data State
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);

    // Pagination State
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    // UI State
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState<FilterType>('All');

    // Initial Load
    useEffect(() => {
        loadConversations(1, true);
    }, []);

    const loadConversations = async (pageNum: number, shouldRefresh: boolean = false) => {
        if (loadingMore) return;

        try {
            if (pageNum === 1) setLoading(true);
            else setLoadingMore(true);

            // Import dynamically or at top (assuming imported at top for this snippet)
            const { getConversations } = require('../../api/chatApi');
            const newConversations = await getConversations(pageNum, 10);

            if (shouldRefresh) {
                if (pageNum === 1) {
                    const firstValidId = newConversations.length > 0 ? newConversations[0].id : '1';
                    const demoConversations: Conversation[] = [
                        {
                            id: 'demo-user-2',
                            user: { id: '2', name: 'User 2 (Demo)', avatar: 'https://api.dicebear.com/7.x/adventurer/png?seed=User2' },
                            lastMessage: 'Tap here to chat as User 1',
                            timestamp: 'Now',
                            unreadCount: 0,
                            isGroup: false,
                        },
                        {
                            id: 'demo-user-1',
                            user: { id: '1', name: 'User 1 (Demo)', avatar: 'https://api.dicebear.com/7.x/adventurer/png?seed=User1' },
                            lastMessage: 'Tap here to chat as User 2',
                            timestamp: 'Now',
                            unreadCount: 0,
                            isGroup: false,
                        }
                    ];
                    // Store the valid ID in the demo object itself or just use it in handlePress?
                    // Better to attach it to the object so we don't rely on array index later.
                    // Actually, let's keep the ID as 'demo-user-x' to identify them, 
                    // and find the valid ID from the state in handlePress.

                    setConversations([...demoConversations, ...newConversations]);
                } else {
                    setConversations(newConversations);
                }
            } else {
                setConversations(prev => [...prev, ...newConversations]);
            }

            setHasMore(newConversations.length === 10);
            setPage(pageNum);
        } catch (error) {
            console.error('Failed to load conversations', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
            setLoadingMore(false);
        }
    };

    const handleRefresh = () => {
        setRefreshing(true);
        loadConversations(1, true);
    };

    const handleLoadMore = () => {
        if (!loadingMore && hasMore && !loading && !searchQuery) { // Disable pagination during search for now
            loadConversations(page + 1);
        }
    };

    const handlePress = (item: Conversation) => {
        let initialUserId: 1 | 2 | undefined;
        let targetChatId = item.id;

        if (item.id === 'demo-user-2') {
            initialUserId = 1;
            // Use the first valid conversation ID if available, otherwise fallback to '1'
            const firstRealConv = conversations.find(c => c.id !== 'demo-user-1' && c.id !== 'demo-user-2');
            targetChatId = firstRealConv ? firstRealConv.id : '1';
        }
        if (item.id === 'demo-user-1') {
            initialUserId = 2;
            const firstRealConv = conversations.find(c => c.id !== 'demo-user-1' && c.id !== 'demo-user-2');
            targetChatId = firstRealConv ? firstRealConv.id : '1';
        }

        navigation.navigate('ChatDetail', {
            chatId: targetChatId,
            name: item.user.name,
            initialUserId: initialUserId
        });
    };

    // Client-side filtering/searching on loaded data
    // In a real app, search usually hits an API endpoint. 
    // For this requirement ("Replace mock list"), we'll filter standard list.
    const filteredConversations = conversations.filter(item => {
        const query = searchQuery.toLowerCase();
        const matchesSearch = item.user.name.toLowerCase().includes(query) ||
            item.lastMessage.toLowerCase().includes(query);

        if (!matchesSearch) return false;

        if (activeFilter === 'Unread') return (item.unreadCount || 0) > 0;
        if (activeFilter === 'Groups') return item.isGroup === true;

        return true;
    });

    const renderItem = ({ item }: { item: Conversation }) => (
        <ConversationRow item={item} onPress={handlePress} />
    );

    const renderFooter = () => {
        if (!loadingMore) return null;
        return (
            <View style={{ paddingVertical: 20 }}>
                <Loader />
            </View>
        );
    };

    const renderEmptyState = () => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
                {loading ? 'Loading chats...' : (searchQuery ? 'No results found' : 'No chats found')}
            </Text>
            {!loading && (
                <Text style={styles.emptySubtext}>
                    {searchQuery
                        ? 'Try a different search term'
                        : `No conversations in "${activeFilter}"`}
                </Text>
            )}
        </View>
    );

    if (loading && !refreshing && page === 1) {
        return (
            <View style={styles.loadingContainer}>
                <Loader />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <View style={{
                zIndex: 10,
                backgroundColor: theme.colors.background,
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
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={[
                    styles.listContent,
                    filteredConversations.length === 0 && { flex: 1 }
                ]}
                ListEmptyComponent={renderEmptyState}
                // Pagination & Refresh
                refreshing={refreshing}
                onRefresh={handleRefresh}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.5}
                ListFooterComponent={renderFooter}
                // Performance
                initialNumToRender={10}
                maxToRenderPerBatch={10}
                windowSize={5}
                removeClippedSubviews={true}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            />
        </SafeAreaView>
    );
};
