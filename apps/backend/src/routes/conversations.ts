import express, { Router, Request, Response } from 'express';
import PrismaClient from '../bin/prisma-client';

const router = express.Router();

router.get('/:userID', async (req, res) => {
    const senderID = req.params.userID;
    try {
        const conversations = await PrismaClient.conversations.findMany({
            where: {
                members: {
                    has: senderID,
                },
            },
        });

        console.log(conversations);

        if (!conversations || conversations.length === 0) {
            res.status(404).json({ error: 'No conversations found with this user ID' });
        }

        res.json(conversations);
    } catch (error) {
        console.log(error);
        res.status(404).json({ error: 'Could not find conversation info' });
    }
});

router.post('/create', async (req, res) => {
    const conversation = req.body;

    try {
        await PrismaClient.conversations.create({
            data: {
                members: conversation.members,
            },
        });
        res.status(200).send({ message: 'Conversation created!' });
    } catch (error) {
        console.log(error);
        res.status(400).json({ error: 'Could not create conversation info' });
    }
});

router.get('/messages/:conversationsID', async (req, res) => {
    const conversationsID = req.params.conversationsID;

    try {
        const messages = await PrismaClient.messages.findMany({
            where: {
                conversationsId: conversationsID,
            },
            orderBy: { timeStamp: 'asc' },
        });
        res.json(messages);

        if (!messages || messages.length === 0) {
            res.status(404);
            //.json({ error: 'No messages found with this conversation ID' });
        }
    } catch (error) {
        console.log(error);
        res.status(404);
        //.json({ error: 'Could not find message info' });
    }
});

router.post('/messages/create', async (req: Request, res: Response): Promise<void> => {
    const message = req.body;
    //console.log(req.body);
    try {
        await PrismaClient.messages.create({
            data: {
                body: message.body,
                sender: message.sender,
                conversationsId: message.conversationsId,
                timeStamp: message.timeStamp,
            },
        });
        res.status(200).send({ message: 'Message created!' });
    } catch (error) {
        console.log(error);
        res.status(404).json({ error: 'Could not find message info' });
    }
});

export default router;
