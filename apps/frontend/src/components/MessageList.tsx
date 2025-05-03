import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import { useAuth } from '@/components/AuthContext.tsx';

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
    const { email } = useAuth();

    useEffect(() => {
        const fetchMessages = async () => {
            //api route
            try {
                const response = await axios.get(
                    API_ROUTES.CONVERSATIONS + `/messages/${conversationId}`
                );

                const data = response.data;
                if (Array.isArray(data)) {
                    setMessages(data); //add messages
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
        <div className="message-list space-y-2 px-4 py-2">
            {messages.length === 0 ? (
                <p>No messages in this conversation.</p>
            ) : (
                messages.map((message, index) => {
                    //Determine if sender or reciever
                    const isOwnMessage = message.sender === email;

                    //Change color and side of screen of text depending on if sender or not
                    return (
                        <div
                            key={index}
                            className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-xs px-4 py-2 rounded-lg shadow ${
                                    isOwnMessage
                                        ? 'bg-primary text-white' //sender
                                        : 'bg-gray-200 text-black'
                                }`}
                            >
                                <p className="text-sm">{message.body}</p>
                                <span
                                    className={`text-xs block mt-1 text-right ${
                                        isOwnMessage ? 'text-blue-200' : 'text-gray-600'
                                    }`}
                                >
                                    {isOwnMessage ? 'You • ' : `${message.sender} • `}
                                    {new Date(message.timeStamp).toLocaleString(undefined, {
                                        month: '2-digit',
                                        day: '2-digit',
                                        year: '2-digit',
                                        hour: '2-digit',
                                        minute: '2-digit',
                                        hour12: true,
                                    })}
                                </span>
                            </div>
                        </div>
                    );
                })
            )}
        </div>
    );
}
