// src/components/SocketProvider.tsx
import React, { useEffect, useState, createContext, useContext } from 'react';
import socket from '../components/backend/socket.ts';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useAuth } from '@/components/AuthContext.tsx';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';

interface Message {
    body: string;
    sender: string;
    conversationsId: string;
    timeStamp: string;
}
export interface NotificationPayload {
    conversationId: string;
    notification: {
        title: string;
        body: string;
    };
}

interface SocketContextType {
    lastMessage: Message | null;
}

const SocketContext = createContext<SocketContextType>({ lastMessage: null });

export const useSocketContext = () => useContext(SocketContext);

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [lastMessage, setLastMessage] = useState<Message | null>(null);
    const navigate = useNavigate();
    const { conversationId } = useParams<{ conversationId: string }>();
    const { email } = useAuth();
    const handleNotification = ({ conversationId, notification }: NotificationPayload) => {
        console.log('Received notification for conversation:', conversationId);
        console.log('Notification content:', notification);
        setLastMessage({
            conversationsId: conversationId,
            sender: notification.title, // ideally you’ll send “New message from Alice”
            body: notification.body, // the actual message text
            timeStamp: new Date().toISOString(), // so your timestamp formatter works
        });

        // clear it after 10s
        setTimeout(() => setLastMessage(null), 10_000);
    };
    const joinAllConversations = async () => {
        if (!email) {
            console.log('[SocketProvider] Email not ready yet, skipping join');
            return;
        }

        console.log('[SocketProvider] Setting employee for:', email);
        socket.emit('set-employee', email);

        try {
            const response = await axios.get(API_ROUTES.CONVERSATIONS + `/${email}`);
            const conversations = response.data;

            if (Array.isArray(conversations)) {
                const ids = conversations.map((c: { id: string }) => c.id);
                console.log('[SocketProvider] Joining conversations:', ids);

                ids.forEach((conversationId: string) => {
                    socket.emit('join-conversation', conversationId);
                });
            } else {
                console.error('Expected an array of conversations but got:', conversations);
            }
        } catch (err) {
            console.error('Failed to fetch conversations:', err);
        }
    };

    useEffect(() => {
        console.log('Email in useEffect:', email);
        socket.emit('set-employee', email);

        if (!email) return;
        const handleReceive = (message: Message) => {
            console.log('Global socket message received:', message);
            console.log(message.sender);

            if (message.sender !== email) {
                setLastMessage(message);
                setTimeout(() => setLastMessage(null), 10000);
            }
        };

        const setup = async () => {
            await joinAllConversations(); // ❷ wait until you’ve joined all rooms
            socket.on('receive-notification', handleNotification);
            socket.on('receive-message', handleReceive);
        };
        setup();

        return () => {
            socket.off('receive-message');
            socket.off('receive-notification');
        };
    }, [email]);

    return (
        <SocketContext.Provider value={{ lastMessage }}>
            {children}
            {lastMessage && lastMessage.sender !== email ? (
                <div className="fixed bottom-4 right-4 z-50">
                    <Alert className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                            <AlertTitle>New Message from {lastMessage.conversationsId}</AlertTitle>
                            <AlertDescription>
                                {lastMessage.sender}: {lastMessage.body}
                            </AlertDescription>
                        </div>
                        <Button
                            onClick={() => navigate(`/chat-room/${lastMessage.conversationsId}`)}
                        >
                            Reply
                        </Button>
                    </Alert>
                </div>
            ) : (
                <></>
            )}
        </SocketContext.Provider>
    );
};
