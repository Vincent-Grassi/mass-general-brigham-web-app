// src/components/SocketProvider.tsx
import React, { useEffect, useState, createContext, useContext } from 'react';
import socket from '../components/backend/socket.ts';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useAuth } from '@/components/AuthContext.tsx';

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

    useEffect(() => {
        socket.on('receive-message', (message: Message) => {
            console.log('Global socket message received:', message);
            if (message.sender !== email) {
                setLastMessage(message);

                // Optional: Auto-clear alert after 5 seconds
                setTimeout(() => setLastMessage(null), 5000);
            }
        });

        return () => {
            socket.off('receive-message');
        };
    }, []);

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
