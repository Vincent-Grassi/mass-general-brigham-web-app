// ChatRoom.tsx
import React, { useEffect, useState } from 'react';
import socket from '../components/backend/socket.ts';
import { useParams } from 'react-router-dom';
import { CreateConversationButton } from '@/components/CreateConversationButton.tsx';

const ChatRoom: React.FC = () => {
    const [messages, setMessages] = useState<string[]>([]);
    const [input, setInput] = useState('');
    const { conversationId } = useParams<{ conversationId: string }>();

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
            <div>
                {messages.map((msg, i) => (
                    <p key={i}>{msg}</p>
                ))}
            </div>
            <input value={input} onChange={(e) => setInput(e.target.value)} />
            <button onClick={sendMessage}>Send</button>
            <CreateConversationButton />
        </div>
    );
};

export default ChatRoom;
