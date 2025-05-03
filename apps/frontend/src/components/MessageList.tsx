import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';

interface Message {
    sender: string;
    body: string;
    timeStamp: string;
}

interface MessageListProps {
    conversationId: string;
}

export function MessageList({ conversationId }: MessageListProps) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const response = await axios.get(
                    API_ROUTES.CONVERSATIONS + `/messages/${conversationId}`
                );

                const data = response.data;
                if (Array.isArray(data)) {
                    setMessages(data);
                } else {
                    setError('Invalid response format.');
                    console.error('Expected an array, got:', data);
                }
            } catch (error) {
                console.error('Error fetching messages:', error);
                setError('Failed to load messages.');
            } finally {
                setLoading(false);
            }
        };

        if (conversationId) {
            fetchMessages();
        }
    }, [conversationId]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="message-list">
            {messages.length === 0 ? (
                <p>No messages in this conversation.</p>
            ) : (
                messages.map((message, index) => (
                    <div key={index} className="message">
                        <p>
                            <strong>{message.sender}</strong>: {message.body}
                        </p>
                        <span>{new Date(message.timeStamp).toLocaleString()}</span>
                    </div>
                ))
            )}
        </div>
    );
}
