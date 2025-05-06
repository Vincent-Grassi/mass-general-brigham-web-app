import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts'; // Update if path differs
import socket from '../components/backend/socket.ts';

interface SendMessageButtonProps {
    conversationId: string;
    senderId: string;
}

export function SendMessageButton({ conversationId, senderId }: SendMessageButtonProps) {
    const [messageBody, setMessageBody] = useState('');
    const [isSending, setIsSending] = useState(false);

    const handleSendMessage = async () => {
        if (!messageBody.trim()) return;

        setIsSending(true);

        const message = {
            body: messageBody,
            sender: senderId,
            conversationsId: conversationId,
            timeStamp: new Date().toISOString(),
        };

        const notification = {
            title: 'New message',
            body: 'You have a message',
        };

        //api route
        try {
            const response = await axios.post(
                API_ROUTES.CONVERSATIONS + '/messages/create',
                message
            );
            console.log(response.data.message);
            setMessageBody(''); //Clear input after success

            console.log('Send Message Button');

            socket.emit('send-message', {
                conversationId,
                message,
            });

            socket.emit('send-notification', {
                conversationId,
                notification: {
                    title: 'New message',
                    body: notification.body,
                },
            });
        } catch (error) {
            console.error('Failed to send message:', error);
        } finally {
            setIsSending(false);
        }
    };

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
            }}
            className="flex items-center space-x-2"
        >
            <div className="flex flex-col w-full">
                <Input
                    type="text"
                    placeholder="Type your message..."
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    disabled={isSending}
                    className="flex-grow"
                    required
                />
                <Button
                    className="mt-2 ml-auto"
                    type="submit"
                    disabled={isSending || !messageBody.trim()}
                >
                    Send
                </Button>
            </div>
        </form>
    );
}
