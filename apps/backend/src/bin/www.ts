import app from '../app.ts';
import http from 'http';
import { AddressInfo } from 'net';
import { createHttpTerminator } from 'http-terminator';
import { Server as SocketIOServer } from 'socket.io';
import PrismaClient from '../bin/prisma-client';
import axios from 'axios';

// Attempt a database connection
console.info('Connecting to database...');
try {
    // This intrinsically connects to the database
    require('./prisma-client.ts');
    console.log('Successfully connected to the database');
} catch (error) {
    // Log any errors
    console.error(`Unable to establish database connection:
  ${error}`);
    process.exit(1); // Then exit
}

// Get port from environment and store in Express
const port: string | undefined = process.env.BACKEND_PORT;

if (port === undefined) {
    console.error('Failed to start: Missing PORT environment variable');
    process.exit(1);
}

app.set('port', port);

// Create the server, enable the application
console.info('Starting server...');
const server: http.Server = http.createServer(app);

const io = new SocketIOServer(server, {
    cors: {
        origin: ['http://localhost:3000', 'https://d1c7tggz7ivl8h.cloudfront.net'],
        methods: ['GET', 'POST'],
        credentials: true,
    },
});

const socketIdMap: { [email: string]: string } = {};

io.on('connection', (socket) => {
    console.log(`A user connected: ${socket.id}`);

    socket.on('set-employee', (email) => {
        socketIdMap[email] = socket.id;
        console.log(`Employee ${email} connected with socket ID: ${socket.id}`);
        console.log('Updated socketIdMap:', socketIdMap);
    });

    //joining a room
    socket.on('join-conversation', (conversationId) => {
        if (socket.data.currentRoom) {
            socket.leave(socket.data.currentRoom);
            console.log(`User ${socket.id} left conversation ${socket.data.currentRoom}`);
        }

        socket.join(conversationId);
        socket.data.currentRoom = conversationId;
        console.log(`User ${socket.id} joined conversation ${conversationId}`);
    });

    //send a message
    socket.on('send-message', async ({ conversationId, message }) => {
        console.log('Sender email:', message.sender);
        try {
            io.to(conversationId).emit('receive-message', message);
        } catch (err) {
            console.error('Failed to emit message:', err);
        }
    });

    socket.on('send-notification', async ({ conversationId, notification }) => {
        try {
            const conversation = await PrismaClient.conversations.findUnique({
                where: { id: conversationId },
            });

            if (!conversation) {
                console.log(`Conversation with ID ${conversationId} not found`);
                return;
            }

            const members = conversation.members;
            console.log(`Sending notification to members of conversation ${conversationId}`);

            console.log('Current socketIdMap:', socketIdMap);

            for (const memberEmail of members) {
                const socketId = socketIdMap[memberEmail];
                if (socketId) {
                    io.to(socketId).emit('receive-notification', {
                        conversationId,
                        notification,
                    });
                    console.log(`Notification sent to ${memberEmail}`);
                }
            }

            console.log(`Notification sent to members of conversation ${conversationId}`);
        } catch (error) {
            console.error('Failed to send notification:', error);
        }
    });

    socket.on('disconnect', () => {
        console.log('Before disconnecting:', socketIdMap);
        for (const [email, socketId] of Object.entries(socketIdMap)) {
            if (socketId === socket.id) {
                delete socketIdMap[email];
                console.log(`User ${socket.id} disconnected: ${socket.id}`);
            }
        }
        console.log('After disconnecting:', socketIdMap);
    });
});

//Export the server, so that testing client can use it
export default server;

// Setup graceful exit logic
// Exit conditions
[
    'SIGHUP',
    'SIGINT',
    'SIGQUIT',
    'SIGILL',
    'SIGTRAP',
    'SIGABRT',
    'SIGBUS',
    'SIGFPE',
    'SIGUSR1',
    'SIGSEGV',
    'SIGUSR2',
    'SIGTERM',
].forEach(function (sig) {
    // On any of those
    process.on(sig, async function () {
        // On shutdown request
        console.info(`Server shutting down due to ${sig}...`);

        // Create a terminator, to safely destroy the HTTP server
        const httpTerminator = createHttpTerminator({
            server,
            gracefulTerminationTimeout: 10,
        });
        await httpTerminator.terminate();

        // Log the exit
        console.log('Server shutdown complete');
        process.exit(0); // Exit normally
    });
});

// Listen on the provided port, on all interfaces
server.listen(port);
server.on('error', onError); // Error handler
server.on('listening', onListening); // Notify that we started

/**
 * Event listener for HTTP server "error" event, to provide user friendly error output and then exit
 */
function onError(error: NodeJS.ErrnoException): void {
    // If we're doing something other than try to listen, we can't help
    if (error.syscall !== 'listen') {
        throw error; // Re-throw
    }

    // Get the pipe/port we're listening on
    const bind: string = typeof port === 'string' ? 'Pipe ' + port : 'Port ' + port;

    // Handle specific listen errors with friendly messages
    switch (error.code) {
        // Server can't get start permission
        case 'EACCES':
            console.error(`Failed to start: ${bind} requires elevated permissions!`);
            process.exit(1);
            break;
        // Server can't get address
        case 'EADDRINUSE':
            console.error(`Failed to start: ${bind} + ' is already in use`);
            process.exit(1); // Exit with failure
            break;
        default:
            // Print the default error otherwise, and exit
            console.error(`Failed to start: Unknown binding error:
    ${error}`);
            process.exit(1);
    }
}

/**
 * Event listener for HTTP server "listening" event.
 */
function onListening(): void {
    // Get the address we're listening on
    const addr: string | AddressInfo | null = server.address();

    // If it's a string, simply get it (it's a pipe)
    const bind: string = typeof addr === 'string' ? 'pipe ' + addr : 'port ' + addr?.port; // Otherwise get the port
    console.info('Server listening on ' + bind);
    console.log(`Server running at http://localhost:${port}`); // Debug output that we're listening
    console.log('Startup complete');
}
