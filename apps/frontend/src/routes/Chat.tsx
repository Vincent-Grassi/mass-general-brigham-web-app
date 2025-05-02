import React, { useEffect, useState } from 'react';
import socket from '../components/backend/socket.ts';
import ProtectedRoute from '@/components/ProtectedRoutes.tsx';

const Chat: React.FC = () => {
    const [messages, setMessages] = useState<{ text: string; sender: string }[]>([]);
    const [input, setInput] = useState('');
    const [currentUser, setCurrentUser] = useState<string | undefined>('');

    useEffect(() => {
        // Listen for incoming messages
        socket.on('chat message', (msg: { text: string; sender: string }) => {
            setMessages((prev) => [...prev, msg]);
        });

        return () => {
            socket.off('chat message');
        };
    }, []);

    const sendMessage = () => {
        if (input.trim()) {
            socket.emit('chat message', {
                text: input,
                sender: currentUser,
            });
            setInput('');
        }
    };

    useEffect(() => {
        // Set current user to socket id on connection
        socket.on('connect', () => {
            setCurrentUser(socket.id); // Set current user to the socket id
        });

        return () => {
            socket.off('connect');
        };
    }, []);

    return (
        <ProtectedRoute>
            <div className="flex flex-col items-center max-w-xl mx-auto p-6 bg-gray-100 rounded-lg shadow-md">
                <div className="w-full h-64 overflow-y-scroll p-4 border border-gray-300 rounded-lg bg-gray-200 mb-6">
                    {messages.map((msg, idx) => (
                        <div
                            key={idx}
                            className={`p-2 mb-2 rounded-md text-gray-700 ${
                                msg.sender === currentUser
                                    ? 'bg-blue-300 self-end' // Current user message
                                    : 'bg-gray-300 self-start' // Received message
                            }`}
                        >
                            {msg.text}
                        </div>
                    ))}
                </div>
                <div className="flex w-full">
                    <input
                        className="w-4/5 p-3 text-sm border border-gray-300 rounded-md mr-2 bg-gray-200 focus:outline-none"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                        placeholder="Type a message..."
                    />
                    <button
                        onClick={sendMessage}
                        className="w-1/5 p-3 bg-blue-500 text-white text-sm rounded-md cursor-pointer hover:bg-blue-600 transition"
                    >
                        Send
                    </button>
                </div>
            </div>
        </ProtectedRoute>
    );
};

export default Chat;
