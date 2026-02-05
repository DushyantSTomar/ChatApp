import React, { useState, useEffect } from 'react';
import { KeyboardAvoidingView, Platform, LayoutAnimation, UIManager } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';
import { styles } from './ChatDetailScreen.styles';
import { Message } from '../../types/chat';
import { MessageList } from '../../components/MessageList/MessageList';
import { MessageInput } from '../../components/MessageInput/MessageInput';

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
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { chatId, name } = route.params;

    const [messages, setMessages] = useState<Message[]>([]);
    const [isSending, setIsSending] = useState(false);

    useEffect(() => {
        // Simulate loading messages
        setMessages(MOCK_MESSAGES);
    }, []);

    const handleSend = (text: string) => {
        setIsSending(true);

        // Simulate network request
        setTimeout(() => {
            const newMessage: Message = {
                id: Date.now().toString(),
                text: text,
                senderId: 'me',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                isMyMessage: true
            };

            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            setMessages(prev => [...prev, newMessage]);
            setIsSending(false);
        }, 1000);
    };

    return (
        <SafeAreaView style={styles.container}>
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
