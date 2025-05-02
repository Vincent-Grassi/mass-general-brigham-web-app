import React, { useEffect, useState } from 'react';
import socket from '../components/backend/socket.ts';
import ProtectedRoute from '@/components/ProtectedRoutes.tsx';
import { useLocation, useNavigate } from 'react-router-dom';

const Chat: React.FC = () => {
    const [messages, setMessages] = useState<{ text: string; sender: string }[]>([]);
    const [input, setInput] = useState('');
    const [currentUser, setCurrentUser] = useState<string | undefined>('');
    const [room, setRoom] = useState<string>(''); //Room state

    const navigate = useNavigate();
    const location = useLocation(); //For accessing the current route information (including room name)
    const searchParams = new URLSearchParams(location.search);
    const roomName = searchParams.get('room');

    useEffect(() => {
        //Get room name from URL query
        const roomName = new URLSearchParams(location.search).get('room');
        if (roomName) {
            setRoom(roomName);
            socket.emit('join room', roomName); //Join the room
        } else {
            navigate('/'); //This doesnt work rn
        }

        //Listen for incoming messages specific to this room
        socket.on('chat message', (msg: { text: string; sender: string; room: string }) => {
            if (msg.room === room) {
                setMessages((prev) => [...prev, msg]);
            }
        });

        return () => {
            socket.off('chat message');
        };
    }, [location, room, navigate]);

    useEffect(() => {
        //Set current user to socket id on connection
        socket.on('connect', () => {
            setCurrentUser(socket.id); //Set current user to the socket id
        });

        return () => {
            socket.off('connect');
        };
    }, [room]);

    const sendMessage = () => {
        if (input.trim() && room) {
            socket.emit('chat message', {
                text: input,
                sender: currentUser,
                room: room, //Include room in the message
            });
            setInput('');
        }
    };

    //This UI is bad, pls fix
    return (
        <ProtectedRoute>
            <div className="flex flex-col items-center max-w-xl mx-auto p-6 bg-gray-100 rounded-lg shadow-md">
                <div className="w-full h-64 overflow-y-scroll p-4 border border-gray-300 rounded-lg bg-gray-200 mb-6">
                    {messages.map((msg, idx) => (
                        <div
                            key={idx}
                            className={`p-2 mb-2 rounded-md text-gray-700 ${
                                msg.sender === currentUser
                                    ? 'bg-blue-300 self-end' //Current user message
                                    : 'bg-gray-300 self-start' //Received message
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
