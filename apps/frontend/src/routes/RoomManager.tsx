import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import socket from '../components/backend/socket.ts';

const RoomManager: React.FC = () => {
    const [room, setRoom] = useState<string>(''); //Room state
    const [newRoom, setNewRoom] = useState<string>(''); //New room creation state
    const navigate = useNavigate();

    const joinRoom = (roomName: string) => {
        if (roomName.trim()) {
            socket.emit('join room', roomName); //Join the room
            navigate(`/chat?room=${roomName}`); //Navigate to chat page with room in URL
        }
    };

    //This lowkey does the samething as joinRoom rn, will make it work later
    const createRoom = () => {
        if (newRoom.trim()) {
            socket.emit('join room', newRoom); //Join the newly created room
            navigate(`/chat?room=${newRoom}`); //Navigate to chat page with room in URL
        }
    };

    return (
        <div className="flex flex-col items-center max-w-xl mx-auto p-6 bg-gray-100 rounded-lg shadow-md">
            <div className="mb-6">
                <div className="flex flex-col items-center">
                    <input
                        type="text"
                        placeholder="Enter room name"
                        value={newRoom}
                        onChange={(e) => setNewRoom(e.target.value)}
                        className="p-2 mb-4 border border-gray-300 rounded-md"
                    />
                    <button
                        onClick={createRoom}
                        className="p-3 bg-blue-500 text-white rounded-md mb-4"
                    >
                        Create Room
                    </button>
                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Join an existing room"
                            value={room}
                            onChange={(e) => setRoom(e.target.value)}
                            className="p-2 mb-4 border border-gray-300 rounded-md"
                        />
                        <button
                            onClick={() => joinRoom(room)}
                            className="p-3 bg-green-500 text-white rounded-md"
                        >
                            Join Room
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RoomManager;
