// src/components/SocketProvider.tsx
import React, { useEffect, useState, createContext, useContext } from 'react';
import socket from '../components/backend/socket.ts';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useAuth } from '@/components/AuthContext.tsx';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';

interface Message {
    body: string;
    sender: string;
    conversationsId: string;
    timeStamp: string;
}

interface SocketContextType {
    lastMessage: Message | null;
}

const SocketContext = createContext<SocketContextType>({ lastMessage: null });

export const useSocketContext = () => useContext(SocketContext);

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [lastMessage, setLastMessage] = useState<Message | null>(null);
    const { email } = useAuth();

    // useEffect(() => {
    //     const joinAllConversations = async () => {
    //         if (!email) {
    //             console.log('[SocketProvider] Email not ready yet, skipping join');
    //             return;
    //         }
    //
    //         console.log('[SocketProvider] Setting employee for:', email);
    //         socket.emit('set-employee', email);
    //
    //         try {
    //             const response = await axios.get(API_ROUTES.CONVERSATIONS + `/${email}`);
    //             const conversations = response.data;
    //
    //             if (Array.isArray(conversations)) {
    //                 const ids = conversations.map((c: { id: string }) => c.id);
    //                 console.log('[SocketProvider] Joining conversations:', ids);
    //
    //                 ids.forEach((conversationId: string) => {
    //                     socket.emit('join-conversation', conversationId);
    //                 });
    //             } else {
    //                 console.error('Expected an array of conversations but got:', conversations);
    //             }
    //         } catch (err) {
    //             console.error('Failed to fetch conversations:', err);
    //         }
    //     };
    //
    //     joinAllConversations();
    //
    //     const handleReceive = (message: Message) => {
    //         if (message.sender !== email) {
    //             setLastMessage(message);
    //             setTimeout(() => setLastMessage(null), 10000);
    //         }
    //     };
    //
    //     socket.on('receive-message', handleReceive);
    //
    //     return () => {
    //         socket.off('receive-message', handleReceive);
    //     };
    // }, [email]);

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

        socket.on('receive-message', handleReceive);

        return () => {
            socket.off('receive-message');
        };
    }, [email]);

    return (
        <SocketContext.Provider value={{ lastMessage }}>
            {children}
            {lastMessage && lastMessage.sender !== email && (
                <div className="fixed bottom-4 right-4 z-50">
                    <Alert>
                        <AlertTitle>New Message from {lastMessage.sender}</AlertTitle>
                        <AlertDescription>{lastMessage.body}</AlertDescription>
                    </Alert>
                </div>
            )}
        </SocketContext.Provider>
    );
};
