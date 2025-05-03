import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import { useAuth } from '@/components/AuthContext.tsx';

interface Conversation {
    id: string;
    members: string[];
}

export function ConversationList() {
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const { email } = useAuth();

    useEffect(() => {
        const fetchConversations = async () => {
            //api route
            try {
                const response = await axios.get(API_ROUTES.CONVERSATIONS + `/${email}`);
                const data = response.data;
                //Add them
                if (Array.isArray(data)) {
                    setConversations(data);
                } else {
                    setError('Invalid response format.');
                    console.error('Expected an array, got:', data);
                }
            } catch (error) {
                console.error('Error fetching conversations:', error);
                setError('Failed to load conversations.');
            } finally {
                setLoading(false);
            }
        };

        if (email) {
            fetchConversations();
        }
    }, [email]);

    if (loading) return <div>Loading conversations...</div>;
    if (error) return <div>{error}</div>;

    //List of conversations, and members associated with them
    return (
        <div className="conversation-list">
            {conversations.length === 0 ? (
                <p>No conversations found.</p>
            ) : (
                <ul>
                    {conversations.map((conversation) => (
                        <li key={conversation.id}>
                            Conversation ID: {conversation.id}
                            <br />
                            Members: {conversation.members.join(', ')}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
