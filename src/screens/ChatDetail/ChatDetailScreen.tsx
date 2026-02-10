import React, { useState, useEffect } from 'react';
import { KeyboardAvoidingView, Platform, LayoutAnimation, UIManager, View, Text, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';
import { styles } from './ChatDetailScreen.styles';
import { theme } from '../../theme';
import { Message } from '../../types/chat';
import { MessageList } from '../../components/MessageList/MessageList';
import { MessageInput } from '../../components/MessageInput/MessageInput';
import { BackArrowIcon } from '../../components/Icons/BackArrowIcon';
import { getMessages, sendMessage } from '../../api/chatApi';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

type ChatDetailRouteProp = RouteProp<RootStackParamList, 'ChatDetail'>;



export const ChatDetailScreen: React.FC = () => {
    const route = useRoute<ChatDetailRouteProp>();
    const navigation = useNavigation();
    const { chatId, name, initialUserId } = route.params;

    const [messages, setMessages] = useState<Message[]>([]);
    const [isSending, setIsSending] = useState(false);
    const [currentUser, setCurrentUser] = useState<1 | 2>(initialUserId || 1);

    const loadMessages = async () => {
        try {
            const data = await getMessages(chatId);
            const simulatedMessages = data.map(msg => ({
                ...msg,
                isMyMessage: msg.senderId === currentUser.toString()
            }));
            setMessages(simulatedMessages);
        } catch (error) {
            console.error('Failed to load messages', error);
        }
    };

    useEffect(() => {
        loadMessages();
    }, [chatId, currentUser]);

    const handleSend = async (text: string) => {
        if (!text.trim()) return;

        const tempId = Date.now().toString();
        const newMessage: Message = {
            id: tempId,
            text: text,
            senderId: currentUser.toString(),
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isMyMessage: true
        };

        // Optimistic Update
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setMessages(prev => [newMessage, ...prev]);
        setIsSending(true);

        try {
            await sendMessage(chatId, currentUser, text);
        } catch (error) {
            console.error('Failed to send message', error);
        } finally {
            setIsSending(false);
        }
    };

    const avatarUrl = `https://api.dicebear.com/7.x/adventurer/png?seed=${encodeURIComponent(name)}`;

    const handleGoBack = () => {
        navigation.goBack();
    };



    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={handleGoBack} style={styles.backButton} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                    <BackArrowIcon size={24} color={theme.colors.primary} />
                </TouchableOpacity>
                <View style={styles.headerAvatar}>
                    <Image
                        source={{ uri: avatarUrl }}
                        style={{ width: '100%', height: '100%' }}
                    />
                </View>
                <Text style={styles.headerName} numberOfLines={1}>{name}</Text>
            </View>

            <KeyboardAvoidingView
                style={styles.keyboardAvoiding}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
            >
                <MessageList messages={messages} inverted={true} />
                <MessageInput onSend={handleSend} isSending={isSending} />
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};
