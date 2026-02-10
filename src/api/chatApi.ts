import { client } from './client';
import { Conversation, Message } from '../types/chat';

interface GetConversationsResponse {
    data: Conversation[];
    total: number;
    page: number;
    limit: number;
}

export const getConversations = async (page: number = 1, limit: number = 10): Promise<Conversation[]> => {
    try {
        const response = await client.get('/conversations', {
            params: {
                page,
                limit,
            },
        });

        console.log('API Response:', JSON.stringify(response.data, null, 2));

        // Robust handling: Check if data is directly an array or nested under 'data'
        const rawData = Array.isArray(response.data)
            ? response.data
            : (response.data?.data || []);

        return rawData.map((item: any) => ({
            id: (item.conversation_id || item.id)?.toString() || Math.random().toString(),
            user: {
                id: item.user?.id || 'unknown',
                name: item.user?.name || 'Unknown User',
                avatar: item.user?.avatar,
            },
            lastMessage: item.lastMessage || '',
            timestamp: item.timestamp || '',
            unreadCount: item.unreadCount || 0,
            isGroup: !!item.isGroup,
        }));
    } catch (error) {
        console.error('Error fetching conversations:', error);
        throw error;
    }
};

export const sendMessage = async (conversationId: string | number, senderId: string | number, content: string): Promise<any> => {
    try {
        const response = await client.post('/messages', {
            conversation_id: parseInt(conversationId.toString(), 10),
            sender_id: parseInt(senderId.toString(), 10),
            content: content
        });
        return response.data;
    } catch (error: any) {
        console.error('Error sending message:', error);
        if (error.response) {
            console.error('Validation Error Data:', JSON.stringify(error.response.data, null, 2));
        }
        throw error;
    }
};

export const getMessages = async (conversationId: string | number, page: number = 1, limit: number = 20): Promise<Message[]> => {
    try {
        const response = await client.get('/messages', {
            params: {
                conversation_id: parseInt(conversationId.toString(), 10),
                page,
                limit,
            },
        });

        // Debug log
        console.log('Fetched Messages:', JSON.stringify(response.data, null, 2));

        const CURRENT_USER_ID = '1'; // Hardcoded for now as per plan

        return response.data.map((msg: any) => ({
            id: msg.id.toString(),
            text: msg.content,
            senderId: msg.sender.id.toString(),
            timestamp: new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isMyMessage: msg.sender.id.toString() === CURRENT_USER_ID,
        }));
    } catch (error) {
        console.error('Error fetching messages:', error);
        throw error;
    }
};
