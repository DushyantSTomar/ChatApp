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

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

type ChatDetailRouteProp = RouteProp<RootStackParamList, 'ChatDetail'>;

const MOCK_MESSAGES: Message[] = [
    { id: '1', text: 'Hey there!', senderId: 'u1', timestamp: '10:00 AM', isMyMessage: false },
    { id: '2', text: 'Hi! How are you?', senderId: 'me', timestamp: '10:01 AM', isMyMessage: true },
    { id: '3', text: 'I am doing great, thanks for asking.', senderId: 'u1', timestamp: '10:02 AM', isMyMessage: false },
    { id: '4', text: 'Are we still meeting today?', senderId: 'u1', timestamp: '10:03 AM', isMyMessage: false },
    { id: '5', text: 'Yes, absolutely!', senderId: 'me', timestamp: '10:05 AM', isMyMessage: true },
];

export const ChatDetailScreen: React.FC = () => {
    const route = useRoute<ChatDetailRouteProp>();
    const navigation = useNavigation();
    const { chatId, name } = route.params;

    const [messages, setMessages] = useState<Message[]>([]);
    const [isSending, setIsSending] = useState(false);

    useEffect(() => {
        setMessages(MOCK_MESSAGES);
    }, []);

    const handleSend = async (text: string) => {
        if (!text.trim()) return;

        const tempId = Date.now().toString();
        const newMessage: Message = {
            id: tempId,
            text: text,
            senderId: 'me',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isMyMessage: true
        };

        // Optimistic Update
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setMessages(prev => [...prev, newMessage]);
        setIsSending(true);

        try {
            console.log('Sending Message:', { chatId, senderId: 1, text });
            const { sendMessage } = require('../../api/chatApi');
            const SENDER_ID = 1; // Temporary hardcoded valid ID
            await sendMessage(chatId, SENDER_ID, text);
        } catch (error) {
            console.error('Failed to send message', error);
            // Optionally remove the message or show error
        } finally {
            setIsSending(false);
        }
    };

    const [imageError, setImageError] = useState(false);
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
                <MessageList messages={messages} />
                <MessageInput onSend={handleSend} isSending={isSending} />
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};
