import React, { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import ProtectedRoute from '@/components/ProtectedRoutes.tsx';

const socket: Socket = io('http://localhost:3001');

const Chat: React.FC = () => {
    const [messages, setMessages] = useState<{ text: string; sender: string }[]>([]);
    const [input, setInput] = useState('');
    const currentUser = socket.id; //Set your current user ID here

    useEffect(() => {
        socket.on('chat message', (msg: { text: string; sender: string }) => {
            setMessages((prev) => [
                ...prev,
                { text: msg.text, sender: msg.sender }, //Store sender as socket.id string
            ]);
        });

        return () => {
            socket.off('chat message');
        };
    }, []);

    const sendMessage = () => {
        if (input.trim()) {
            socket.emit('chat message', { text: input, sender: currentUser }); //Send current user's socket.id with the message
            setInput('');
        }
    };

    return (
        <ProtectedRoute>
            <div className="flex flex-col items-center max-w-xl mx-auto p-6 bg-gray-100 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-gray-700 mb-6">Chat</h2>
                <div className="w-full h-64 overflow-y-scroll p-4 border border-gray-300 rounded-lg bg-gray-200 mb-6">
                    {messages.map((msg, idx) => (
                        <div
                            key={idx}
                            className={`p-2 mb-2 rounded-md text-gray-700 ${
                                msg.sender === currentUser ? 'bg-blue-300' : 'bg-gray-300' // Compare sender's socket.id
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
