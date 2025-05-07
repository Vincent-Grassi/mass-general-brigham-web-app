// ChatRoom.tsx
import React, { useEffect, useState } from 'react';
import socket from '../components/backend/socket.ts';
import { useParams } from 'react-router-dom';
import { CreateConversationButton } from '@/components/CreateConversationButton.tsx';
import { SendMessageButton } from '@/components/SendMessageButton.tsx';
import { useAuth } from '@/components/AuthContext.tsx';
import { MessageList } from '@/components/MessageList.tsx';
import { ConversationList } from '@/components/ConversationList.tsx';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';

interface Message {
    body: string;
    sender: string;
    conversationsId: string;
    timeStamp: string;
}

interface NotificationPayload {
    conversationId: string;
    notification: {
        title: string;
        body: string;
    };
}

const ChatRoom: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const { conversationId } = useParams<{ conversationId: string }>();
    const { email } = useAuth();

    useEffect(() => {
        console.log('Current user email:', email);
        setMessages([]);

        //socket.emit('set-employee', email);
        socket.emit('join-conversation', conversationId);

        const handleMessage = (message: Message) => {
            setMessages((prev) => [...prev, message]);
            console.log('Received in ChatRoom');
        };

        const handleNotification = ({ conversationId, notification }: NotificationPayload) => {
            console.log('Received notification for conversation:', conversationId);
            console.log('Notification content:', notification);
        };

        socket.on('receive-message', handleMessage);
        socket.on('receive-notification', handleNotification);

        return () => {
            socket.off('receive-message', handleMessage);
            socket.off('receive-notification', handleNotification);
        };
    }, [conversationId, email]);

    return (
        <div className="flex h-screen">
            <Card className="flex flex-col w-[20%] h-screen shadow-lg p-0 gap-0">
                <CardHeader className="items-center justify-center py-6 border-b">
                    <CardTitle className="text-center text-lg font-bold">Messages</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 overflow-y-auto divide-y p-0">
                    <ConversationList />
                </CardContent>
                <CardFooter className="h-[7%] border-t justify-center !p-0">
                    <CreateConversationButton />
                </CardFooter>
            </Card>
        </div>
    );
};

export default ChatRoom;
