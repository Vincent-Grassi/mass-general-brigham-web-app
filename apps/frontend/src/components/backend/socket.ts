import { io, Socket } from 'socket.io-client';

const socket: Socket = io('http://localhost:3001', {
    withCredentials: true,
});

export default socket;
