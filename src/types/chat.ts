export interface User {
    id: string;
    name: string;
    avatar?: string;
}

export interface Conversation {
    id: string;
    user: User;
    lastMessage: string;
    timestamp: string; // ISO string or formatted time string
    unreadCount?: number;
    isGroup?: boolean;
}

export interface Message {
    id: string;
    text: string;
    senderId: string;
    timestamp: string;
    isMyMessage: boolean;
}
