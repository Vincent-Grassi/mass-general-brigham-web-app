import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.get('/', async (req: Request, res: Response) => {
    const directory = await PrismaClient.directory.findMany();
    //console.log(directory);
    if (directory == null) {
        console.log('No directory found');
        res.sendStatus(404);
    } else {
        res.send(directory);
    }
});

export default router;
