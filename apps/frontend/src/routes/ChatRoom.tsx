// ChatRoom.tsx
import React, { useEffect, useState } from 'react';
import socket from '../components/backend/socket.ts';
import { useParams } from 'react-router-dom';
import { CreateConversationButton } from '@/components/CreateConversationButton.tsx';
import { SendMessageButton } from '@/components/SendMessageButton.tsx';
import { useAuth } from '@/components/AuthContext.tsx';
import { MessageList } from '@/components/MessageList.tsx';
import { ConversationList } from '@/components/ConversationList.tsx';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupAction,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInput,
    SidebarInset,
    SidebarMenu,
    SidebarMenuAction,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSkeleton,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarProvider,
    SidebarRail,
    SidebarSeparator,
    SidebarTrigger,
    useSidebar,
} from '@/components/ui/sidebar.tsx';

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
    const [input, setInput] = useState('');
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
        <div className="flex">
            {/*<SidebarProvider>*/}
            {/*    <Sidebar className="w-64 h-300 bg-gray-800 text-white">*/}
            {/*        <SidebarHeader>*/}
            {/*            <h2 className="text-xl text-black">Chat Sidebar</h2>*/}
            {/*        </SidebarHeader>*/}
            {/*        <SidebarContent className="text-black">*/}
            {/*            <SidebarMenu>*/}
            {/*                <SidebarMenuItem className="text-black">Conversations</SidebarMenuItem>*/}
            {/*            </SidebarMenu>*/}
            {/*            <ConversationList />*/}
            {/*        </SidebarContent>*/}
            {/*        <SidebarFooter>*/}
            {/*            <CreateConversationButton />*/}
            {/*        </SidebarFooter>*/}
            {/*    </Sidebar>*/}
            {/*</SidebarProvider>*/}
            {/* Probably should be made into its own component */}
            <div className="w-[20%] h-screen bg-accent/40 text-white flex flex-col p-5">
                {/* Header*/}
                <div className="p-4 font-bold border-b border-primary justify-center items-center">
                    <h2 className="text-xl text-black">Chat Sidebar</h2>
                </div>
                {/* Content */}
                <div className="flex-1 overflow-y-auto p-4 text-black">
                    <div className="mb-2 font-medium">Conversations</div>
                    <ConversationList />
                </div>
                {/* Footer */}
                <div className="p-4 border-t border-primary flex justify-center items-center">
                    <CreateConversationButton />
                </div>
            </div>

            <div className="w-[80%] h-full item-center p-5">
                <h2 className="text-center font-bold">Conversation: {conversationId}</h2>
                <MessageList conversationId={conversationId!} />

                <div className="message-list space-y-2 px-4 py-2">
                    {messages.length === 0 ? (
                        <p></p>
                    ) : (
                        messages.map((msg, index) => {
                            const isOwnMessage = msg.sender === email;
                            return (
                                <div
                                    key={index}
                                    className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-xs px-4 py-2 rounded-lg shadow ${
                                            isOwnMessage
                                                ? 'bg-primary text-white'
                                                : 'bg-gray-200 text-black'
                                        }`}
                                    >
                                        <p className="text-sm">{msg.body}</p>
                                        <span
                                            className={`text-xs block mt-1 text-right ${
                                                isOwnMessage ? 'text-blue-200' : 'text-gray-600'
                                            }`}
                                        >
                                            {isOwnMessage ? 'You • ' : `${msg.sender} • `}
                                            {new Date(msg.timeStamp).toLocaleString(undefined, {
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
                <SendMessageButton conversationId={conversationId!} senderId={email!} />
            </div>
        </div>
    );
};

export default ChatRoom;
