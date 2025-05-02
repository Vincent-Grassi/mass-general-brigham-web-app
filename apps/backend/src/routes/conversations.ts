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

export default router;
