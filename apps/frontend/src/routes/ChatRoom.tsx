// ChatRoom.tsx
import React, { useEffect, useState } from 'react';
import socket from '../components/backend/socket.ts';
import { useParams } from 'react-router-dom';
import { CreateConversationButton } from '@/components/CreateConversationButton.tsx';
import { SendMessageButton } from '@/components/SendMessageButton.tsx';
import { useAuth } from '@/components/AuthContext.tsx';
import { MessageList } from '@/components/MessageList.tsx';

const ChatRoom: React.FC = () => {
    const [messages, setMessages] = useState<string[]>([]);
    const [input, setInput] = useState('');
    const { conversationId } = useParams<{ conversationId: string }>();
    const { email } = useAuth();

    useEffect(() => {
        socket.emit('join-conversation', conversationId);

        socket.on('receive-message', (message: string) => {
            setMessages((prev) => [...prev, message]);
        });

        return () => {
            socket.off('receive-message');
        };
    }, [conversationId]);

    const sendMessage = () => {
        socket.emit('send-message', { conversationId, message: input });
        setInput('');
    };

    return (
        <div>
            <h2>Conversation: {conversationId}</h2>
            <MessageList conversationId={conversationId!} />
            <SendMessageButton conversationId={conversationId!} senderId={email!} />
            <CreateConversationButton />
        </div>
    );
};

export default ChatRoom;
